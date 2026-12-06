import pytest

from refund import net_refund, refund_amount, restocking_fee


@pytest.mark.parametrize(
    "price,qty,pct,expected",
    [
        (1000, 1, 100, 1000),
        (1000, 2, 100, 2000),
        (1000, 1, 50, 500),
        (1000, 3, 25, 750),
        (999, 1, 100, 999),
        (999, 2, 50, 999),
        (1, 1, 100, 1),
        (0, 5, 100, 0),
        (500, 0, 100, 0),
        (1000, 1, 0, 0),
        (333, 3, 100, 999),
        (1250, 4, 20, 1000),
    ],
)
def test_refund_amount_whole_cents(price, qty, pct, expected):
    assert refund_amount(price, qty, pct) == expected


def test_refund_rounding():
    # 2.5 cents rounds half up to 3 (not to the even neighbour, 2).
    assert refund_amount(250, 1, 1) == 3
    assert refund_amount(350, 1, 1) == 4
    assert refund_amount(450, 1, 1) == 5


@pytest.mark.parametrize("price,qty,expected", [(1000, 1, 100), (999, 1, 99), (1, 1, 0), (500, 2, 100)])
def test_restocking_fee(price, qty, expected):
    assert restocking_fee(price, qty) == expected


@pytest.mark.parametrize(
    "price,qty,pct,expected",
    [(1000, 1, 100, 900), (1000, 2, 100, 1800), (1000, 1, 5, 0), (1000, 1, 50, 400)],
)
def test_net_refund(price, qty, pct, expected):
    assert net_refund(price, qty, pct) == expected


def test_net_refund_never_negative():
    assert net_refund(100, 1, 1) == 0
