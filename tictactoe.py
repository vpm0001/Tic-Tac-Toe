import random
from rich.console import Console
from rich.table import Table
from rich.panel import Panel
from rich.prompt import Prompt
from rich.align import Align
from rich import box

class TicTacToe:
    def __init__(self):
        self.board = [" " for _ in range(9)]
        self.current_player = "X"
        self.console = Console()

    def display_board(self):
        table = Table(show_header=False, box=box.SQUARE, show_edge=True, padding=(1, 2))
        for _ in range(3):
            table.add_column(justify="center", vertical="middle")

        for i in range(0, 9, 3):
            row = []
            for j in range(3):
                val = self.board[i+j]
                if val == "X":
                    row.append("[bold cyan]X[/bold cyan]")
                elif val == "O":
                    row.append("[bold magenta]O[/bold magenta]")
                else:
                    row.append(f"[dim]{i+j+1}[/dim]")
            table.add_row(*row)
            if i < 6:
                table.add_section()

        self.console.clear()
        self.console.print(Panel(Align.center("[bold yellow]TIC TAC TOE[/bold yellow]"), style="blue"))
        self.console.print(Align.center(table))
        self.console.print(f"\n[bold]Current Player:[/bold] {self.current_player_styled()}")

    def current_player_styled(self):
        if self.current_player == "X":
            return "[bold cyan]X[/bold cyan]"
        return "[bold magenta]O[/bold magenta]"

    def check_winner(self):
        win_conditions = [
            (0, 1, 2), (3, 4, 5), (6, 7, 8),  # rows
            (0, 3, 6), (1, 4, 7), (2, 5, 8),  # cols
            (0, 4, 8), (2, 4, 6)              # diags
        ]
        for combo in win_conditions:
            if self.board[combo[0]] == self.board[combo[1]] == self.board[combo[2]] != " ":
                return self.board[combo[0]]
        if " " not in self.board:
            return "Tie"
        return None

    def make_move(self, position):
        if self.board[position] == " ":
            self.board[position] = self.current_player
            self.current_player = "O" if self.current_player == "X" else "X"
            return True
        return False

    def ai_move(self):
        # Simple AI: pick a random empty spot
        empty_spots = [i for i, spot in enumerate(self.board) if spot == " "]
        if empty_spots:
            move = random.choice(empty_spots)
            self.make_move(move)

    def play(self):
        self.console.print(Panel("Welcome to Modern Tic Tac Toe!", style="green"))
        mode = Prompt.ask("[1] Single Player (vs AI)\n[2] Multi-Player\nSelect mode", 
                          choices=["1", "2"], default="1", 
                          show_choices=False)
        
        while True:
            self.display_board()
            
            if mode == "1" and self.current_player == "O":
                self.console.print("[italic italic]AI is thinking...[/italic italic]")
                import time
                time.sleep(1)
                self.ai_move()
            else:
                try:
                    move = Prompt.ask(f"Enter position (1-9)")
                    idx = int(move) - 1
                    if 0 <= idx <= 8:
                        if not self.make_move(idx):
                            self.console.print("[bold red]Position already taken![/bold red]")
                            import time
                            time.sleep(1)
                    else:
                        self.console.print("[bold red]Invalid position![/bold red]")
                        import time
                        time.sleep(1)
                except ValueError:
                    self.console.print("[bold red]Please enter a number![/bold red]")
                    import time
                    time.sleep(1)

            winner = self.check_winner()
            if winner:
                self.display_board()
                if winner == "Tie":
                    self.console.print(Panel(Align.center("[bold yellow]It's a Tie![/bold yellow]"), border_style="yellow"))
                else:
                    win_style = "cyan" if winner == "X" else "magenta"
                    self.console.print(Panel(Align.center(f"[bold {win_style}]{winner} Wins![/bold {win_style}]"), border_style=win_style))
                break

if __name__ == "__main__":
    game = TicTacToe()
    game.play()
