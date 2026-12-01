package solution

import (
	"cmp"
	"io"
	"log"
	"maps"
	"os"
	"slices"
	"strconv"
	"strings"
)

func setup(path string) []string {
	file, err := os.Open(path)
	if err != nil {
		log.Fatal(err)
	}
	defer file.Close()
	b, err := io.ReadAll(file)
	if err != nil {
		log.Fatal(err)
	}
	return strings.Split(strings.TrimRight(string(b), "\n"), "\n")
}

func parseInt(input string) int {
	number, err := strconv.Atoi(input)
	if err != nil {
		log.Fatal("failed to parse input line", err)
	}
	return number
}

func sortMapByValue(m map[int]int, desc bool) []int {
	keys := slices.Collect(maps.Keys(m))
	slices.SortFunc(keys, func(a, b int) int {
		var c int
		if desc {
			c = cmp.Compare(m[a], m[b])
		} else {
			c = cmp.Compare(m[b], m[a])
		}
		if c != 0 {
			return c
		}
		// Tie-breaker: if counts are equal, sort by ID ascending
		return cmp.Compare(a, b)
	})
	return keys
}

// Solution i/o
func Solution(path string) int {
	input := setup(path)
	// create dictionary
	dict := make(map[int]int)
	// loop through ids
	for _, v := range input {
		i := parseInt(v)
		// count ids
		dict[i]++
	}
	// sort ids
	sortedIDs := sortMapByValue(dict, false)
	result := 1
	// multiply top 3
	topCount := 3
	for i := range topCount {
		result *= sortedIDs[i]
	}
	return result
}

// Solution2 i/o
func Solution2(path string) int {
	input := setup(path)
	// create dictionary
	dict := make(map[int]int)
	// loop through ids
	for _, v := range input {
		i := parseInt(v)
		// count ids
		dict[i]++
	}
	// sort ids
	sortedIDs := sortMapByValue(dict, true)
	result := 1
	// multiply bottom 3
	bottomCount := 3
	for i := range bottomCount {
		result *= sortedIDs[i]
	}
	return result
}
