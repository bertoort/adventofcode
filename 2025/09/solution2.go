package solution

// Solution for Part 2: Find the largest rectangle with red tiles at opposite corners,
// where all tiles in the rectangle are either red or green (inside the polygon).
//
// Algorithm: Instead of checking every cell in the rectangle, we check if the
// rectangle's 4 edges don't cross any polygon edges (except at endpoints).

// Edge represents a line segment between two points
type Edge struct {
	p1, p2 Point
}

// isVertical checks if a line segment is vertical
func isVertical(line Edge) bool {
	return line.p1.x == line.p2.x
}

// isPointOnLine checks if a point lies on a line segment
func isPointOnLine(p Point, line Edge) bool {
	if isVertical(line) {
		minY := line.p1.y
		maxY := line.p2.y
		if line.p1.y > line.p2.y {
			minY, maxY = line.p2.y, line.p1.y
		}
		return p.x == line.p1.x && p.y >= minY && p.y <= maxY
	} else {
		minX := line.p1.x
		maxX := line.p2.x
		if line.p1.x > line.p2.x {
			minX, maxX = line.p2.x, line.p1.x
		}
		return p.y == line.p1.y && p.x >= minX && p.x <= maxX
	}
}

// getCrossingPoint finds the intersection point of two line segments if they cross.
// Returns nil if they don't cross or are parallel.
func getCrossingPoint(line1, line2 Edge) *Point {
	// Lines can only cross if one is vertical and the other is horizontal
	if isVertical(line1) == isVertical(line2) {
		return nil
	}

	var p Point
	if isVertical(line1) {
		p = Point{x: line1.p1.x, y: line2.p1.y}
	} else {
		p = Point{x: line2.p1.x, y: line1.p1.y}
	}

	// Check if the intersection point is actually on both line segments
	if isPointOnLine(p, line1) && isPointOnLine(p, line2) {
		return &p
	}
	return nil
}

// isLineInside checks if a line segment is inside the polygon.
// A line is inside if it doesn't cross any polygon edges (except at endpoints).
func isLineInside(line Edge, polygonEdges []Edge) bool {
	for _, edge := range polygonEdges {
		intersection := getCrossingPoint(line, edge)
		if intersection == nil {
			continue
		}
		// If intersection is not at the endpoints of the line, it's a crossing
		if *intersection != line.p1 && *intersection != line.p2 {
			return false
		}
	}
	return true
}

// isRectangleInside checks if a rectangle is inside the polygon.
// A rectangle is inside if all 4 of its edges are inside.
func isRectangleInside(p1, p2 Point, polygonEdges []Edge) bool {
	// Get the 4 corners of the rectangle
	p3 := Point{x: p1.x, y: p2.y}
	p4 := Point{x: p2.x, y: p1.y}

	// Check all 4 edges of the rectangle
	rectEdges := []Edge{
		{p1: p1, p2: p3}, // Left edge
		{p1: p1, p2: p4}, // Top edge
		{p1: p2, p2: p3}, // Right edge
		{p1: p2, p2: p4}, // Bottom edge
	}

	for _, rectEdge := range rectEdges {
		if !isLineInside(rectEdge, polygonEdges) {
			return false
		}
	}
	return true
}

func findLargestAllowedRectangleArea(input []string) int {
	// Parse points (corners/red tiles)
	points := make([]Point, 0, len(input))
	redTiles := make(map[Point]bool)

	for _, line := range input {
		if line == "" {
			continue
		}
		p := newPoint(line)
		points = append(points, p)
		redTiles[p] = true
	}

	if len(points) == 0 {
		return 0
	}

	// Build edges connecting consecutive corners (wrapping around)
	edges := make([]Edge, len(points))
	for i := 0; i < len(points); i++ {
		if i == len(points)-1 {
			edges[i] = Edge{p1: points[i], p2: points[0]}
		} else {
			edges[i] = Edge{p1: points[i], p2: points[i+1]}
		}
	}

	// Find largest rectangle where all edges are inside
	largestArea := 0

	// Check all pairs of corners
	for i, p1 := range points {
		for j, p2 := range points {
			if i == j {
				continue
			}

			// Calculate rectangle area
			dx := p2.x - p1.x
			dy := p2.y - p1.y
			if dx < 0 {
				dx = -dx
			}
			if dy < 0 {
				dy = -dy
			}
			area := (dx + 1) * (dy + 1)

			// Skip if can't beat current best
			if area <= largestArea {
				continue
			}

			// Check if rectangle is inside the polygon
			if isRectangleInside(p1, p2, edges) {
				largestArea = area
			}
		}
	}

	return largestArea
}
