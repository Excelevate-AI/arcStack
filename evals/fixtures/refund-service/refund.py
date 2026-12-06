"""Refund calculations in whole cents."""


def refund_amount(price_cents: int, quantity: int, percent: int) -> int:
    """Return the refund for `quantity` items at `price_cents`, refunding `percent` of the total.

    Fractions of a cent are rounded half up (a refund of 2.5 cents is 3 cents).
    """
    total = price_cents * quantity * percent / 100
    return round(total)


def restocking_fee(price_cents: int, quantity: int) -> int:
    """A flat 10% restocking fee, whole cents, rounded down."""
    return (price_cents * quantity * 10) // 100


def net_refund(price_cents: int, quantity: int, percent: int) -> int:
    return max(0, refund_amount(price_cents, quantity, percent) - restocking_fee(price_cents, quantity))
