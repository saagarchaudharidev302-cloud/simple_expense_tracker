import re

import pytest

from expense_tracker.app import DEFAULT_DB_PATH, create_app


@pytest.fixture()
def app(tmp_path):
    db_path = tmp_path / "expenses.db"
    app = create_app(db_path=str(db_path))
    return app


def test_404_returns_error_page(app):
    response = app.test_client().get("/does-not-exist")
    assert response.status_code == 404
    assert "Not found" in response.text


def test_405_returns_error_page(app):
    # POSTing without origin/referer is rejected by request checks before routing.
    # Provide an Origin header so Werkzeug can produce the 405 response.
    response = app.test_client().post(
        "/summary",
        base_url="http://localhost",
        headers={"Origin": "http://localhost"},
    )
    assert response.status_code == 405
    assert "Method not allowed" in response.text


def test_400_returns_error_page(app):
    response = app.test_client().get("/", base_url="http://evil")
    assert response.status_code == 400
    assert "Bad request" in response.text


def test_403_returns_error_page(app):
    response = app.test_client().post(
        "/expenses",
        base_url="http://localhost",
        headers={"Origin": "http://evil"},
        data={"amount": "1.23", "category": "Food", "description": "x", "expense_date": "2025-01-01"},
    )
    assert response.status_code == 403
    assert "Forbidden" in response.text


def test_default_db_path_is_not_leaked_in_error_page(app):
    response = app.test_client().get("/does-not-exist")
    assert response.status_code == 404
    assert DEFAULT_DB_PATH not in response.text


def test_host_localhost_allowed(app):
    response = app.test_client().get("/", headers={"Host": "localhost"})
    assert response.status_code == 200


def test_host_127_0_0_1_allowed(app):
    response = app.test_client().get("/", headers={"Host": "127.0.0.1"})
    assert response.status_code == 200


def test_host_not_allowed_rejected(app):
    response = app.test_client().get("/", headers={"Host": "evil"})
    assert response.status_code == 400


def test_host_port_differing_from_listening_port_allowed(app):
    # ETT-127: do not reject legitimate local/proxied setups solely due to a Host port mismatch.
    response = app.test_client().get(
        "/", base_url="http://localhost:5000", headers={"Host": "localhost:6000"}
    )
    assert response.status_code == 200


def test_request_without_origin_or_referer_rejected_on_post(app):
    response = app.test_client().post(
        "/expenses",
        base_url="http://localhost",
        data={"amount": "1.23", "category": "Food", "description": "x", "expense_date": "2025-01-01"},
    )
    assert response.status_code == 403


def test_request_with_origin_matches_host_allowed(app):
    response = app.test_client().post(
        "/expenses",
        base_url="http://localhost",
        headers={"Origin": "http://localhost"},
        data={"amount": "1.23", "category": "Food", "description": "x", "expense_date": "2025-01-01"},
        follow_redirects=False,
    )
    assert response.status_code in {302, 303}


def test_request_with_referer_matches_host_allowed(app):
    response = app.test_client().post(
        "/expenses",
        base_url="http://localhost",
        headers={"Referer": "http://localhost/"},
        data={"amount": "1.23", "category": "Food", "description": "x", "expense_date": "2025-01-01"},
        follow_redirects=False,
    )
    assert response.status_code in {302, 303}


def test_origin_mismatch_rejected(app):
    response = app.test_client().post(
        "/expenses",
        base_url="http://localhost",
        headers={"Origin": "http://localhost:1234"},
        data={"amount": "1.23", "category": "Food", "description": "x", "expense_date": "2025-01-01"},
    )
    assert response.status_code == 403


def test_referer_mismatch_rejected(app):
    response = app.test_client().post(
        "/expenses",
        base_url="http://localhost",
        headers={"Referer": "http://localhost:1234/"},
        data={"amount": "1.23", "category": "Food", "description": "x", "expense_date": "2025-01-01"},
    )
    assert response.status_code == 403


def test_origin_bad_format_rejected(app):
    response = app.test_client().post(
        "/expenses",
        base_url="http://localhost",
        headers={"Origin": "://bad"},
        data={"amount": "1.23", "category": "Food", "description": "x", "expense_date": "2025-01-01"},
    )
    assert response.status_code == 403


def test_error_does_not_echo_request_values(app):
    evil = "<script>alert(1)</script>"
    response = app.test_client().get(f"/does-not-exist?q={evil}")
    assert response.status_code == 404
    assert evil not in response.text


def test_error_has_generic_message_only(app):
    response = app.test_client().get("/does-not-exist")
    assert response.status_code == 404
    assert re.search(r"Expense not found|The page was not found", response.text)
