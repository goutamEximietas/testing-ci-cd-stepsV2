"""
Load testing script simulating peak order submission
"""
import time
import random

def simulate_order_submission():
    # Simulate order submission logic
    time.sleep(random.uniform(0.01, 0.05))  # Simulate latency
    return True

if __name__ == '__main__':
    start_time = time.time()
    num_requests = 10000
    successes = 0
    for _ in range(num_requests):
        if simulate_order_submission():
            successes += 1
    duration = time.time() - start_time
    print(f"Sent {num_requests} requests in {duration:.2f} seconds with {successes} successes.")
