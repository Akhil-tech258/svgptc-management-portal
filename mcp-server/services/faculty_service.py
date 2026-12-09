from .api_client import get_api_data


def get_total_faculty() -> dict:
    data = get_api_data("faculty")
    return {
        "total_faculty": int(data["total_faculty"]),
        "active_faculty": int(data["active_faculty"]),
    }
