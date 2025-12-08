from enum import Enum
from pathlib import Path

input_file: Path = Path(__file__).parent / "input.txt"


class Direction(Enum):
    LEFT = "L"
    RIGHT = "R"


class Safe:
    def __init__(self, starting_position: int) -> None:
        self.position = starting_position
        self.final_positions: list[int] = []
        self.position_history: list[int] = []

    def move(self, direction: Direction, steps: int) -> None:
        match direction:
            case Direction.LEFT:
                for i in range(1, steps + 1):
                    self.position = (self.position - 1) % 100
                    self.position_history.append(self.position)
            case Direction.RIGHT:
                for i in range(1, steps + 1):
                    self.position = (self.position + 1) % 100
                    self.position_history.append(self.position)

        self.final_positions.append(self.position)

    def count_final_zeros(self) -> int:
        return sum(1 for position in self.final_positions if position == 0)

    def count_passed_zeros(self) -> int:
        return sum(1 for position in self.position_history if position == 0)


def read_input_into_movements() -> list[tuple[Direction, int]]:
    movements: list[tuple[Direction, int]] = []

    with open(input_file, "r") as file:
        for line in file:
            direction = line[0]
            steps = int(line[1:])
            movements.append((Direction(direction), steps))
    return movements


def part_1() -> None:
    safe = Safe(50)
    movements = read_input_into_movements()

    for movement in movements:
        safe.move(movement[0], movement[1])

    print(f"Final Position: {safe.position}")
    print(f"Number of Final Zeros: {safe.count_final_zeros()}")


def part_2() -> None:
    safe = Safe(50)
    movements = read_input_into_movements()

    for movement in movements:
        safe.move(movement[0], movement[1])

    print(f"Final Position: {safe.position}")
    print(f"Number of Passed Zeros: {safe.count_passed_zeros()}")
