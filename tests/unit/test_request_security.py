from expense_tracker.app import create_app


def test_host_localhost_port_mismatch_allowed(tmp_path):
    # Use a real file database (not :memory:) because app initialization and
    # request handling may use different connections.
    db_path = tmp_path / "expenses.db"
    app = create_app(db_path=str(db_path))
    client = app.test_client()

    response = client.get("/", headers={"Host": "localhost:1234"})
    assert response.status_code == 200
