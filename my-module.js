/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
    if (!Array.isArray(ranges)) {
        throw new TypeError('ranges must be an array of [start, end] pairs');
    }
    if (typeof threshold !== 'number' || Number.isNaN(threshold) || threshold < 0) {
        throw new TypeError('threshold must be a non-negative number');
    }

    // Normalize and filter invalid ranges
    const normalized = ranges
        .filter(r => Array.isArray(r) && r.length === 2)
        .map(([s, e]) => [Number(s), Number(e)])
        .filter(([s, e]) => Number.isFinite(s) && Number.isFinite(e) && s < e);

    if (normalized.length === 0) return [];

    normalized.sort((a, b) => (a[0] - b[0]) || (a[1] - b[1]));

    const merged = [];
    let [curStart, curEnd] = normalized[0];

    for (let i = 1; i < normalized.length; i++) {
        const [nextStart, nextEnd] = normalized[i];

        if (nextStart <= curEnd || (nextStart - curEnd) <= threshold) {
            curEnd = Math.max(curEnd, nextEnd);
        } else {
            merged.push([curStart, curEnd]);
            curStart = nextStart;
            curEnd = nextEnd;
        }
    }

    merged.push([curStart, curEnd]);
    return merged;
};

module.exports = {
    mergeTimeRanges
};