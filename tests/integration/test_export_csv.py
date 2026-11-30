import csv
import io


def _create(client, *, amount="12.34", category="Food", description="Lunch", expense_date="2026-01-10"):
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


def test_export_csv_downloads_and_escapes(client):
    _create(client, description="Hello, world\nsecond line")

    response = client.get("/export.csv")
    assert response.status_code == 200
    assert response.headers["Content-Type"].startswith("text/csv")
    assert "attachment" in response.headers.get("Content-Disposition", "")

    text = response.data.decode("utf-8")
    rows = list(csv.reader(io.StringIO(text)))
    assert rows[0] == ["date", "category", "description", "amount"]
    assert rows[1][0] == "2026-01-10"
    assert rows[1][1] == "Food"
    assert rows[1][2] == "Hello, world\nsecond line"
    assert rows[1][3] == "12.34"


def test_export_csv_respects_filters(client):
    _create(client, category="Food", expense_date="2026-01-10")
    _create(client, category="Travel", expense_date="2026-02-10")

    response = client.get("/export.csv?category=Food")
    text = response.data.decode("utf-8")
    assert "Travel" not in text
    assert "Food" in text
