import time
import threading


def func1():
    for i in range(5):
        print(i)
        # time.sleep(1)

def func2():
    for i in range(5):
        print(i)
        # time.sleep(1)


thread1 = threading.Thread(target=func1)
thread2 = threading.Thread(target=func2)


# print("lalalala.........")
thread1.start()
thread2.start()

thread1.join()
thread2.join()

print("main thread......")