def _create(client, *, amount="10.00", category="Food", description="x", expense_date="2026-01-10"):
    return client.post(
        "/expenses",
        data={
            "amount": amount,
            "category": category,
            "description": description,
            "expense_date": expense_date,
        },
        headers={"Origin": "http://localhost"},
        follow_redirects=False,
    )


def test_summary_page_shows_month_totals(client):
    _create(client, amount="1.00", expense_date="2026-01-01")
    _create(client, amount="2.50", expense_date="2026-01-15")
    _create(client, amount="3.00", expense_date="2026-02-01")

    response = client.get("/summary")
    assert response.status_code == 200
    html = response.data.decode("utf-8")

    assert "2026-01" in html
    assert "2026-02" in html
    assert "3.50" in html  # Jan total
    assert "3.00" in html  # Feb total
