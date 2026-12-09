import json
import os
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError


def get_api_data(endpoint: str) -> dict:
    base_url = os.getenv("SVGPTC_API_BASE_URL", "").rstrip("/")
    token = os.getenv("MCP_STATS_TOKEN", "")

    if not base_url or not token:
        raise RuntimeError(
            "SVGPTC_API_BASE_URL or MCP_STATS_TOKEN is missing."
        )

    request = Request(
        f"{base_url}/api/mcp/stats/{endpoint}",
        headers={
            "Authorization": f"Bearer {token}",
            "Accept": "application/json",
        },
        method="GET",
    )

    try:
        with urlopen(request, timeout=30) as response:
            data = json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        if error.code == 401:
            raise RuntimeError(
                "Backend rejected the MCP token. Check your environment variable."
            ) from None
        raise RuntimeError(f"Backend returned HTTP {error.code}.") from None
    except URLError:
        raise RuntimeError("Could not connect to the SVGP backend.") from None

    if not data.get("success"):
        raise RuntimeError("Backend request was unsuccessful.")

    return data
