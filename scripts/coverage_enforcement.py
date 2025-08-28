"""
Script to enforce minimum 80% unit test coverage
"""
import subprocess
import sys

MIN_COVERAGE = 80.0


def check_coverage():
    try:
        result = subprocess.run(['pytest', '--cov=.', '--cov-report=term'], capture_output=True, text=True)
        output = result.stdout
        print(output)
        for line in output.splitlines():
            if 'TOTAL' in line:
                parts = line.split()
                coverage_str = parts[-1].replace('%', '')
                coverage = float(coverage_str)
                if coverage < MIN_COVERAGE:
                    print(f"Coverage {coverage}% is below minimum required {MIN_COVERAGE}%")
                    sys.exit(1)
                else:
                    print(f"Coverage {coverage}% meets the minimum requirement.")
                    return
        print("Coverage information not found.")
        sys.exit(1)
    except Exception as e:
        print(f"Error checking coverage: {e}")
        sys.exit(1)


if __name__ == '__main__':
    check_coverage()
