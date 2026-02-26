"""
MOCK Fingerprint Recognition Module
-------------------------------------
This is a mock version that bypasses real fingerprint biometric validation.
In a production environment, this would use OpenCV + skimage to preprocess
fingerprint images and do minutiae-point matching to verify identity.

For demo/testing purposes, any uploaded fingerprint image is accepted as 'Live'.
"""

def FingerprintRecognition(image_path_1, image_path_2):
    """
    Mock fingerprint recognition — always returns 'Live'.

    Original behavior: preprocesses both fingerprint images (grayscale, blur,
    threshold, skeletonize), extracts minutiae points, then compares them.
    A match score > 500 = 'Live', otherwise 'Fake'.

    Args:
        image_path_1 (str): Path to the registered user fingerprint image.
        image_path_2 (str): Path to the uploaded fingerprint image.

    Returns:
        str: Always 'Live' in mock mode.
    """
    print(f"[MOCK] Fingerprint validation called:")
    print(f"[MOCK]   Registered: {image_path_1}")
    print(f"[MOCK]   Uploaded:   {image_path_2}")
    print("[MOCK] Skipping real fingerprint matching — returning 'Live'")
    return 'Live'