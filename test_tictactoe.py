import unittest
from tictactoe import TicTacToe

class TestTicTacToe(unittest.TestCase):
    def setUp(self):
        self.game = TicTacToe()

    def test_win_row(self):
        self.game.board = ["X", "X", "X", " ", " ", " ", " ", " ", " "]
        self.assertEqual(self.game.check_winner(), "X")

    def test_win_col(self):
        self.game.board = ["O", " ", " ", "O", " ", " ", "O", " ", " "]
        self.assertEqual(self.game.check_winner(), "O")

    def test_win_diag(self):
        self.game.board = ["X", " ", " ", " ", "X", " ", " ", " ", "X"]
        self.assertEqual(self.game.check_winner(), "X")

    def test_tie(self):
        self.game.board = ["X", "O", "X", "X", "O", "O", "O", "X", "X"]
        self.assertEqual(self.game.check_winner(), "Tie")

    def test_no_winner(self):
        self.game.board = ["X", "O", " ", " ", " ", " ", " ", " ", " "]
        self.assertIsNone(self.game.check_winner())

if __name__ == "__main__":
    unittest.main()
