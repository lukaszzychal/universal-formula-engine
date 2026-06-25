
def count_text(text: str):
    words = len(text.split())
    chars = len(text)
    chars_no_spaces = len(text.replace(" ", ""))
    return {
        "words": words,
        "characters": chars,
        "characters_no_spaces": chars_no_spaces
    }
