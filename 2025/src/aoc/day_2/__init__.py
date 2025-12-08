from pathlib import Path

input_file: Path = Path(__file__).parent / "input.txt"


def read_input_into_product_id_ranges() -> list[tuple[int, int]]:
    product_id_ranges: list[tuple[int, int]] = []

    with open(input_file, "r") as file:
        for product_id in file.read().split(","):
            ids = product_id.strip().split("-")
            product_id_ranges.append((int(ids[0]), int(ids[1])))

    return product_id_ranges


def find_invalid_ids_in_range(id_range: tuple[int, int]) -> list[int]:
    invalid_ids: list[int] = []

    for id_num in range(id_range[0], id_range[1] + 1):
        s = str(id_num)
        if len(s) % 2 == 0:
            half = len(s) // 2
            if s[:half] == s[half:]:
                invalid_ids.append(id_num)

    return invalid_ids


def find_additional_invalid_ids_in_range(id_range: tuple[int, int]) -> set[int]:
    invalid_ids: set[int] = set()

    for id_num in range(id_range[0], id_range[1] + 1):
        s = str(id_num)
        for pattern_length in range(1, len(s) // 3 + 1):
            if len(s) % pattern_length == 0:
                repetitions = len(s) // pattern_length
                if repetitions >= 3:
                    pattern = s[:pattern_length]
                    if pattern * repetitions == s:
                        invalid_ids.add(id_num)
                        break

    return invalid_ids


def part_1() -> None:
    invalid_ids: list[int] = []
    product_id_ranges: list[tuple[int, int]] = read_input_into_product_id_ranges()

    for range in product_id_ranges:
        invalid_ids.extend(find_invalid_ids_in_range(range))

    print(f"Part 1 Answer: {sum(invalid_ids)}")


def part_2() -> None:
    invalid_ids: set[int] = set()
    product_id_ranges: list[tuple[int, int]] = read_input_into_product_id_ranges()

    for range in product_id_ranges:
        invalid_ids.update(find_invalid_ids_in_range(range))
        invalid_ids.update(find_additional_invalid_ids_in_range(range))

    print(f"Part 2 Answer: {sum(invalid_ids)}")
