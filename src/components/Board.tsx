import React from "react";
import Card from "./Card";
import GameBoard from "../models/GameBoard";

interface BoardProps {
  selectedGameBoardName: string;
  gameBoard: GameBoard;
  pairs: string[];
  pairCount: number;
  circles: string[];
  icons: string[];
  matchesMade: number;
  onTimerStart: () => void;
  onFoundMatch: (icon: string) => void;
  onNoMatch: () => void;
  onWin: () => void;
  resetBoard: (name: string) => void;
  onChangeGameBoard: (name: string) => void;
}

interface BoardState {
  firstCardSelection: boolean;
  lockedDown: string;
  selectedCircle: number | null;
  selectedCard: string | null;
  selectedGameBoardName: string;
  gameBoard: GameBoard;
  isTimerOn?: boolean;
  className?: string;
}

interface CardValue {
  id: number;
  circle: string;
  icon: string;
  iconUniqueId: string;
}

export default class Board extends React.Component<BoardProps, BoardState> {
  cardRefs: Record<number, Card | null> = {};

  constructor(props: BoardProps) {
    super(props)

    this.onTimerStart = this.onTimerStart.bind(this)
    this.onFoundMatch = this.onFoundMatch.bind(this)
    this.onNoMatch = this.onNoMatch.bind(this)
    this.onWin = this.onWin.bind(this)
    this.resetBoard = this.resetBoard.bind(this)
    this.onChangeGameBoard = this.onChangeGameBoard.bind(this)
    this.state = {
      firstCardSelection: true,
      lockedDown: "grid-container game-on",
      selectedCircle: null,
      selectedCard: null,
      selectedGameBoardName: props.selectedGameBoardName,
      gameBoard: props.gameBoard
    };
  }

  /*    */
  onChangeGameBoard(_gameName: string) {
    this.render()
    alert(_gameName)
  }

  /*      */
  onTimerStart() {
    this.props.onTimerStart()
    this.setState({ className: "grid-container game-on" })
  }

  /*      */
  onNoMatch(e) {
    this.props.onNoMatch()
    this.resetBoardSelection(e)
    if (this.state.selectedCircle !== null) this.deselectCard(this.state.selectedCircle)
    this.setState({ firstCardSelection: true })
  }

  /*      */
  onFoundMatch(icon, i1, i2, e) {
    // Remove pair from play
    this.props.onFoundMatch(icon)
    this.getCardRef(i1).setState({ className: "found" })
    this.getCardRef(i2).setState({ className: "found" })

    this.props.matchesMade === this.props.pairCount - 1 ? this.onWin() : this.resetBoardSelection(e)
  }

  /*      */
  onWin() {
    // Reset classNames to original
    let i = 0;
    for (var ref in this.cardRefs) {
      this.getCardRef(Number(ref)).setState({ className: this.props.circles[i++] })
    }

    // Adding class 'winner' animates the board
    this.setState({
      firstCardSelection: true,
      lockedDown: "grid-container winner",
      selectedCircle: null,
      selectedCard: null
    })

    this.props.onWin()
  }

  /*  Remove clicked styling  */
  getCardRef(index: number): Card {
    const card = this.cardRefs[index]
    if (!card) throw new Error(`Missing card ref at index ${index}`)
    return card
  }

  deselectCard(index: number) {
    this.getCardRef(index).setState({ className: this.getCardRef(index).state.className.replace("clicked", "") })
  }

  /*  Remove lockdown styling.  Need to blur after state change.  */
  resetBoardSelection(e: React.MouseEvent<HTMLDivElement>) {
    this.setState({
      firstCardSelection: true,
      lockedDown: "grid-container game-on",
      selectedCircle: null,
      selectedCard: null
    });

    e.currentTarget.blur()
  }

  /*    */
  handleCardClick(e: React.MouseEvent<HTMLDivElement>, i: number, icon: string) {
    //alert(this.state.selectedGameBoardName)

    if (!this.state.isTimerOn) this.onTimerStart()

    e.currentTarget.blur()

    if (this.getCardRef(i).state.className === "trans" || this.getCardRef(i).state.className === "found") return;

    if (this.state.firstCardSelection) {  // User selected first card, stop hover effect on all circles
      this.setState({
        firstCardSelection: false,
        lockedDown: "grid-container no-hover game-on",
        selectedCircle: i,
        selectedCard: icon
      })

      this.getCardRef(i).setState({ className: this.getCardRef(i).state.className + " clicked" })  // Keep selected open
      return;
    }
    else if (this.state.selectedCircle === i) {  // Clicked same element twice, so deselect
      this.deselectCard(i)
      this.resetBoardSelection(e)
      return;
    }
    else if (this.state.selectedCircle !== null && this.state.selectedCard === icon) {  // User found matching card
      this.onFoundMatch(icon, i, this.state.selectedCircle, e)
      return;
    }
    
    this.onNoMatch(e);
  }

  /*    */
  resetBoard(_selectedGameBoardName: string) {
    //alert(this.state.gameBoard.name)
    //this.props.resetBoard(selectedGameBoardName)
    alert('123')
  }

  /*    */
  renderCard = (index: number, props: CardValue): React.ReactElement => (
    <Card key={index}
          value={props}
          ref={(card: Card | null) => { this.cardRefs[index] = card }}
          onClick={(e) => this.handleCardClick(e, index, props.icon)} />);

  /*      */
  renderCards(): React.ReactElement[] {
    let counter = 0;
    let arr = [];

    // Add an icon for each non-transparent dot 
    for (let i = 0; i < this.state.gameBoard.circles.length; i++) {
      const props: CardValue = {
        id: i,
        circle: this.state.gameBoard.circles[i],
        icon: this.state.gameBoard.pairs[counter],
        iconUniqueId: "i" + counter
      }

      arr.push(this.renderCard(i, props))

      if (this.state.gameBoard.circles[i] !== "trans") counter++;
    }
    return arr;
  }

  /*  Render Board  */
  render = () => (
    <div className={"box " + this.state.gameBoard.name} >
      <div className={this.state.lockedDown}>
        {this.renderCards()}
      </div>
    </div>);
}