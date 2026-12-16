#include <stdint.h>
#include <limits.h>

int divide(int dividend, int divisor) {
    if (dividend == INT_MIN && divisor == -1) return INT_MAX;
    int sign = (dividend < 0) ^ (divisor < 0) ? -1 : 1;

    uint32_t dd = (dividend < 0) ? 0u - (uint32_t) dividend : (uint32_t) dividend;
    uint32_t ds = (divisor < 0) ? 0u - (uint32_t) divisor : (uint32_t) divisor;
    uint32_t res = 0;

    for (int i = 31; i >= 0; --i) {
        if ((dd >> i) >= ds) {
            dd -= ds << i;
            res |= 1u << i;
        }
    }

    return (sign < 0) ? -(int64_t) res : res;
}
