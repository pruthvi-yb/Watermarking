"""
MOCK Iris Recognition Module
-----------------------------
This is a mock version that bypasses real iris biometric validation.
In a production environment, this would use a trained TFLearn/TensorFlow model
(iris-0.001-2conv-basic.model) to classify iris images as 'Live' or 'Fake'.

For demo/testing purposes, any uploaded iris image is accepted as 'Live'.
"""

def IrisRecognition(fileName2):
    """
    Mock iris recognition — always returns 'Live'.

    Original behavior: loads iris image, runs it through a CNN model
    (tflearn + tensorflow) to classify as 'Live' or 'Fake'.

    Args:
        fileName2 (str): The filename of the uploaded iris image.

    Returns:
        str: Always 'Live' in mock mode.
    """
    print(f"[MOCK] Iris validation called with: {fileName2}")
    print("[MOCK] Skipping real iris model — returning 'Live'")
    return 'Live'