from __future__ import annotations

import pytest

from expense_tracker.app import _extract_hostname, _host_is_allowed


@pytest.mark.parametrize(
    ("host", "expected"),
    [
        ("localhost", "localhost"),
        ("localhost:5000", "localhost"),
        ("127.0.0.1:5000", "127.0.0.1"),
        ("[::1]", "::1"),
        ("[::1]:5000", "::1"),
        ("example.com:80", "example.com"),
        ("example.com", "example.com"),
    ],
)
def test_extract_hostname(host: str, expected: str) -> None:
    assert _extract_hostname(host) == expected


@pytest.mark.parametrize(
    "host",
    [
        "[::1",  # missing closing bracket
        "[::1]garbage",  # invalid suffix
        "localhost:abcd",  # invalid port
        "",  # empty
        "   ",  # whitespace
    ],
)
def test_extract_hostname_invalid(host: str) -> None:
    assert _extract_hostname(host) is None


def test_host_is_allowed_localhost(app):
    with app.test_request_context("/", headers={"Host": "localhost:5000"}):
        assert _host_is_allowed() is True


def test_host_is_allowed_ipv6_loopback(app):
    with app.test_request_context("/", headers={"Host": "[::1]:5000"}):
        assert _host_is_allowed() is True


def test_host_is_denied_non_local(app):
    with app.test_request_context("/", headers={"Host": "example.com"}):
        assert _host_is_allowed() is False
