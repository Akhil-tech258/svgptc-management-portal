from dotenv import load_dotenv
from fastmcp import FastMCP

from services.student_service import get_total_students
from services.faculty_service import get_total_faculty

load_dotenv()

mcp = FastMCP("SVGP TC Management")


@mcp.tool()
def students_count() -> int:
    """Get the total number of students in the SVGP database."""
    return get_total_students()


@mcp.tool()
def faculty_count() -> dict:
    """Get total and active faculty member counts."""
    return get_total_faculty()


if __name__ == "__main__":
    mcp.run()
