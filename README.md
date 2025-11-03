# Merge Discontinuous Time Ranges

A NodeJS module that merges time ranges based on overlaps and a threshold value.

## Problem Description

This module solves the problem of merging discontinuous time ranges where:
- Each range is represented as `[start, end]` in UNIX timestamps (milliseconds)
- Ranges are half-open intervals (includes start, excludes end)
- Ranges may overlap or be separated by small gaps
- Gaps smaller than a specified threshold should be merged

## Implementation Details

### Core Function
```javascript
mergeTimeRanges(ranges: Array<[number, number]>, threshold: number): Array<[number, number]>
```

### Features
- Handles overlapping and adjacent time ranges
- Merges ranges separated by gaps smaller than threshold
- Returns sorted, non-overlapping intervals
- Input validation for arrays and numeric values
- Edge case handling

### Time Complexity
- O(n log n) where n is the number of ranges (due to sorting)
- Space Complexity: O(n) for storing the merged ranges

## Usage

```javascript
const timeRangeModule = require('./my-module.js');

const ranges = [
    [1000, 2000],
    [2500, 4000],
    [3900, 4100]
];
const threshold = 200;

const result = timeRangeModule.mergeTimeRanges(ranges, threshold);
```

## Example Test Cases

### Example 1: Overlapping Ranges
```javascript
Input:
ranges = [
    [1000, 2000],
    [2500, 4000],
    [3900, 4100],
    [8000, 9000],
    [9050, 9500]
];
threshold = 200;

Output:
[
    [1000, 2000],
    [2500, 4100],
    [8000, 9500]
]
```

### Example 2: Non-Merging Ranges
```javascript
Input:
ranges = [
    [0, 10],
    [15, 20],
    [25, 30]
];
threshold = 4;

Output:
[
    [0, 10],
    [15, 20],
    [25, 30]
]
```

### Example 3: Complete Merge
```javascript
Input:
ranges = [
    [0, 10],
    [12, 15],
    [17, 25],
    [27, 35]
];
threshold = 3;

Output:
[
    [0, 35]
]
```

## Error Handling

The module includes comprehensive error handling for:
- Invalid input arrays
- Non-numeric values
- Negative thresholds
- Malformed range pairs
- Invalid range orders (end before start)

## Testing

Test cases are included in `test.js`. To run the tests:
```bash
node test.js
```

## Author Notes

- Implementation follows clean code principles
- No external dependencies required
- Modular design for easy integration
- Thoroughly tested with edge cases
- Optimized for performance with single-pass merging after sort

## Submission Information
- Created: November 2025
- Language: JavaScript
- Platform: NodeJS
