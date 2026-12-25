import React, { Component } from "react";
import Board from "./components/Board";
import Menu from "./components/Menu";
import Score from "./components/Score";
import Resources from "./resources/Resources";
import GameBoard from "./models/GameBoard";
import GameBoardCard from "./models/GameBoardCard";
import GameBoardName from "./models/GameBoardName";
import LanguageSetting from "./models/LanguageSetting";
import ScoreLabel from "./models/ScoreLabel";
import HamburgerMenu from "react-hamburger-menu";
import "./App.css";

interface GameState {
  attemptCount: number;
  matchesMade: number;
  found: string[];
  isTimerOn: boolean;
  startTime: number;
  elapsed: number;
  showScore: boolean;
  isMenuOpen: boolean;
  showBackButton: boolean;
  selectedLanguage: string;
  selectedGameBoardName: string | null;
  gameBoard: GameBoard | null;
  pairs: string[];
  pairCount: number;
  circles: string[];
  winner: boolean;
}

interface GameHistoryState {
  memoryGame?: {
    view?: "picker" | "game";
    gameName?: string;
  };
}

class App extends Component {
  render = () => (
      <div className="App">
        <Game />
      </div>);
}

const defaultSelectedLanguage = "en"

class Game extends React.Component<{}, GameState> {
  languageSettings: LanguageSetting[];
  gameBoardNames: GameBoardName[];
  scoreLabels: ScoreLabel[];
  gameBoardCards: GameBoardCard[];
  gameBoards: GameBoard[];
  timer: ReturnType<typeof setInterval> | undefined;

  constructor(props: {}) {
    super(props)

    this.onTimerStart = this.onTimerStart.bind(this)
    this.onHamburgerMenuClick = this.onHamburgerMenuClick.bind(this)
    this.onFoundMatch = this.onFoundMatch.bind(this)
    this.onNoMatch = this.onNoMatch.bind(this)
    this.onWin = this.onWin.bind(this)
    this.getGameBoard = this.getGameBoard.bind(this)
    this.onLanguageSelectionChange = this.onLanguageSelectionChange.bind(this)
    
    this.onGameBoardNameSelectionChange = this.onGameBoardNameSelectionChange.bind(this)
    this.resetBoard = this.resetBoard.bind(this)

    this.languageSettings = this.getLanguageSettings()
    this.gameBoardNames = this.getGameBoardNames()
    this.scoreLabels = this.getScoreLabels()
    this.gameBoardCards = this.getGameBoardCards()
    this.gameBoards = this.getGameBoards()
    const startupGameBoard = import.meta.env.VITE_USE_DEFAULT_GAME === "true"
      ? this.getGameBoard(import.meta.env.VITE_DEFAULT_GAME)
      : null

    this.state = {
      attemptCount: 0,
      matchesMade: 0,
      found: [],
      isTimerOn: false,
      startTime: 1,
      elapsed: 0,
      showScore: false,
      isMenuOpen: false,
      showBackButton: false,
      selectedLanguage: defaultSelectedLanguage,
      selectedGameBoardName: startupGameBoard?.name ?? null,
      gameBoard: startupGameBoard,
      pairs: startupGameBoard?.pairs ?? [],
      pairCount: startupGameBoard?.pairCount ?? 0,
      circles: startupGameBoard?.circles ?? [],
      winner: false
    }
  }
  
  // #region Init
  componentDidMount() {
    this.setDocumentTitle()
    window.addEventListener("popstate", this.onHistoryChange)
    window.history.replaceState(this.getHistoryState("picker"), "")
    if (this.state.gameBoard) {
      window.history.pushState(this.getHistoryState("game", this.state.gameBoard.name), "")
    }
  }

  componentWillUnmount() {
    window.removeEventListener("popstate", this.onHistoryChange)
  }

  getHistoryState(view: "picker" | "game", gameName?: string): GameHistoryState {
    const currentState = window.history.state
    return {
      ...(currentState && typeof currentState === "object" ? currentState : {}),
      memoryGame: { view, gameName }
    }
  }

  onHistoryChange = (event: PopStateEvent) => {
    const memoryGame = (event.state as GameHistoryState | null)?.memoryGame
    const gameBoard = memoryGame?.view === "game" ? this.getGameBoard(memoryGame.gameName) : null
    if (gameBoard) {
      this.onGameBoardNameSelectionChange(gameBoard.name, false)
      return
    }
    this.showGamePicker()
  }

  setDocumentTitle(language: string = this.state.selectedLanguage, gameName: string | null = this.state.selectedGameBoardName) {
    language = language ?? this.state.selectedLanguage
    let scoreLabel = this.scoreLabels.find(sl => sl.labelType === "game-title");
    let displayName = scoreLabel.displayNames.find(dn => dn.language === language)
    let selectedGameBoardName = this.gameBoardNames.find(board => board.name === gameName)
    let selectedGameTitle = selectedGameBoardName?.displayNames.find(dn => dn.language === language)
    document.title = displayName.name + (selectedGameTitle?.name ? " - " + selectedGameTitle.name : "")
  }

  /*    */
  getGameBoardCards = (): GameBoardCard[] => Resources.gameBoardCards
  
  /*    */
  getGameBoards(): GameBoard[] {
    let arr = []
    for (var gameBoardCard of this.gameBoardCards) {
      arr.push(new GameBoard(gameBoardCard.name, gameBoardCard.circles, Resources.icons))
    }
    return arr
  }

  /*    */
  getGameBoard = (gameName: string): GameBoard | undefined => this.gameBoards.find(gb => gb.name === gameName)

  // #endregion Init

  /*    */
  resetBoard(selectedGameBoardName: string) {
    const gameBoard = this.getGameBoard(selectedGameBoardName)
    if (!gameBoard) throw new Error(`Unknown game board: ${selectedGameBoardName}`)
    this.setState({ selectedGameBoardName, gameBoard })
    //alert('app.resetBoard('+this.state.gameBoard.name+')')
    //alert('app.resetBoard('+selectedGameBoardName+')')
    //this.render()  
  }

  // #region State Management
  /*    */
  setGameBoard(gameBoard: GameBoard) {
    if (gameBoard) {
      this.setState({
        attemptCount: 0,
        matchesMade: 0,
        found: [],
        isTimerOn: false,
        startTime: 1,
        elapsed: 0,
        showScore: false,
        showBackButton: false,
        //isMenuOpen: false,  set to true if you want to immediately close menu after selection change
        selectedGameBoardName: gameBoard.name,
        gameBoard: gameBoard,
        pairs: gameBoard.pairs,
        pairCount: gameBoard.pairCount,
        circles: gameBoard.circles,
        winner: false
      })
    }
  }
  // #endregion State Management

  // #region Datasource
  /*  Datasource  */
  getGameBoardNames = (): GameBoardName[] => Resources.gameBoardNames

  /*  Datasource  */
  getLanguageSettings = (): LanguageSetting[] => Resources.languageSettings

  /*  Datasource  */
  getScoreLabels = (): ScoreLabel[] => Resources.scoreLabels
  // #endregion Datasource

  // #region Option Change Handlers
  /*    */
  onGameBoardNameSelectionChange(gameName: string, updateHistory = true) {
    const gameBoard = this.getGameBoard(gameName)
    if (!gameBoard) throw new Error(`Unknown game board: ${gameName}`)
    if (updateHistory && gameBoard) {
      const historyState = this.getHistoryState("game", gameBoard.name)
      if (this.state.gameBoard) {
        window.history.replaceState(historyState, "")
      } else {
        window.history.pushState(historyState, "")
      }
    }
    this.setState({ selectedGameBoardName: gameName })
    //alert('app.onGameBoardSelectionChange    ' + gameName)
    // let gameBoard = this.getGameBoard(gameName)
    // this.setState({ selectedGameBoardName: gameName, gameBoard: gameBoard })
    this.resetTimer()
    this.setGameBoard(gameBoard)
    this.resetBoard(gameBoard.name)
    this.setDocumentTitle(this.state.selectedLanguage, gameBoard.name)
    this.onChangeGameBoard(gameBoard.name)
  }

  /*    */
  onChangeGameBoard(_gameName: string) {
    //alert("onChangeGameBoard(" + gameName + ")")
    //alert("onChangeGameBoard(" + this.state.selectedGameBoardName + ")")
  }

  /*    */
  onLanguageSelectionChange(name: string) {
    this.setState({ selectedLanguage: name })
    this.setDocumentTitle(name)
  }
  // #endregion Option Change Handlers

  // #region Timer
  /*    */
  onTimerStart = (): void => this.startTimer()

  /*    */
  onTimerStop = (): void => this.stopTimer()

  /*    */
  startTimer() {
    this.setState({
      isTimerOn: true,
      elapsed: this.state.elapsed,
      startTime: Date.now() - this.state.elapsed
    })

    this.timer = setInterval(() => this.setState({
      elapsed: Date.now() - this.state.startTime
    }), 1000)
  }

  /*    */
  stopTimer() {
    this.setState({ isTimerOn: false })
    //clearInterval(this.timer)
  }

  /*    */
  resetTimer() {
    if (this.timer !== undefined) clearInterval(this.timer)
    this.timer = undefined
    this.setState({
      elapsed: 0,
      isTimerOn: false,
      startTime: 1
    })
  }

  //#endregion Timer

  // #region Game Play
  /*    */
  onFoundMatch(icon: string) {
    this.setState({
      attemptCount: this.state.attemptCount + 1,
      matchesMade: this.state.matchesMade + 1
    });

    this.setState(prevState => ({
      found: [...prevState.found, icon]
    }))

    this.setState({ showScore: true })

    if (this.state.matchesMade === this.state.gameBoard.pairCount - 1) {
      this.onWin()
    }
    else {
      setTimeout(() => this.setState({ showScore: false }), 2500)
    }
  }

  /*    */
  onNoMatch() {
    this.setState({
      attemptCount: this.state.attemptCount + 1
    })
    setTimeout(() => this.setState({ showScore: false }), 2500)
  }

  /*    */
  onWin() {
    this.stopTimer()
    this.setState({ showScore: true, winner: true })
  }

  /*    */
  onReset = () => {
    if (this.state.selectedGameBoardName) this.resetBoard(this.state.selectedGameBoardName)
    //window.location.reload()
  }
  // #endregion Game Play

  /*    */
  onHamburgerMenuClick = () => this.setState({ isMenuOpen: !this.state.isMenuOpen })

  onGameScreenClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!(event.target instanceof Element) || !event.target.closest(".grid-container")) {
      this.setState({ showBackButton: true })
    }
  }

  onBackToPicker = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    if (window.history.state?.memoryGame?.view === "game") {
      window.history.back()
      return
    }
    this.showGamePicker()
  }

  showGamePicker() {
    this.resetTimer()
    this.setState({
      attemptCount: 0,
      matchesMade: 0,
      found: [],
      showScore: false,
      showBackButton: false,
      selectedGameBoardName: null,
      gameBoard: null,
      pairs: [],
      pairCount: 0,
      circles: [],
      winner: false,
      isMenuOpen: false
    })
    this.setDocumentTitle(this.state.selectedLanguage, null)
  }

  /*    */
  render = () => (
    <div onClick={this.state.gameBoard ? this.onGameScreenClick : undefined}>
      {this.state.gameBoard ? (
        <>
          <div className="menu">
            <Menu isMenuOpen={this.state.isMenuOpen}
                  selectedGameBoardName={this.state.selectedGameBoardName}
                  selectedLanguage={this.state.selectedLanguage}
                  onHamburgerMenuClick={this.onHamburgerMenuClick}
                  onGameBoardNameSelectionChange={this.onGameBoardNameSelectionChange}
                  onLanguageSelectionChange={this.onLanguageSelectionChange} />
          </div>
          <div>
            <div className="outer">
              <Board selectedGameBoardName={this.state.selectedGameBoardName}
                     gameBoard={this.state.gameBoard}
                     pairs={this.state.pairs}
                     pairCount={this.state.pairCount}
                     circles={this.state.circles}
                     icons={this.state.gameBoard.icons}
                     matchesMade={this.state.matchesMade}
                     onTimerStart={this.onTimerStart}
                     onFoundMatch={this.onFoundMatch}
                     onNoMatch={this.onNoMatch}
                     onWin={this.onWin}
                     resetBoard={this.resetBoard}
                     onChangeGameBoard={this.onChangeGameBoard} />
            </div>
            <div className="game-info">
              <Score showScore={this.state.showScore}
                     winner={this.state.winner}
                     icons={this.state.gameBoard.icons}
                     found={this.state.found}
                     pairCount={this.state.pairCount}
                     matchesMade={this.state.matchesMade}
                     attemptCount={this.state.attemptCount}
                     elapsed={this.state.elapsed}
                     selectedLanguage={this.state.selectedLanguage}
                     onReset={this.onReset} />
            </div>
            <div className="hamburger">
              <HamburgerMenu isOpen={this.state.isMenuOpen}
                             menuClicked={this.onHamburgerMenuClick}
                             width={0}
                             height={0}
                             strokeWidth={5}
                             rotate={0}
                             color="darkgray"
                             borderRadius={0}
                             animationDuration={0.5} />
            </div>
          </div>
          {this.state.showBackButton && (
            <button
              type="button"
              className="back-to-picker"
              aria-label={this.state.selectedLanguage === "fr" ? "Retour au choix du jeu" : "Back to game selection"}
              onClick={this.onBackToPicker}
            >
              <span aria-hidden="true">←</span>
            </button>
          )}
        </>
      ) : (
        <main className="game-picker">
          <h1>Remember</h1>
          <p>{this.state.selectedLanguage === "fr" ? "Choisissez un jeu pour commencer" : "Choose a game to begin"}</p>
          <div className="game-picker-options">
            {this.gameBoardNames.filter(game => import.meta.env.SHOW_ALL_GAMES === "true" || game.include).map(game => (
              <button
                className="game-picker-option"
                key={game.name}
                onClick={() => this.onGameBoardNameSelectionChange(game.name)}
              >
                {game.displayNames.find(name => name.language === this.state.selectedLanguage)?.name ?? game.name}
              </button>
            ))}
          </div>
          <label className="game-picker-language">
            <span>{this.state.selectedLanguage === "fr" ? "Langue" : "Language"}</span>
            <select
              aria-label={this.state.selectedLanguage === "fr" ? "Langue" : "Language"}
              value={this.state.selectedLanguage}
              onChange={event => this.onLanguageSelectionChange(event.target.value)}
            >
              {this.languageSettings.map(language => (
                <option key={language.language} value={language.language}>{language.name}</option>
              ))}
            </select>
          </label>
        </main>
      )}
    </div>);
}

export default App;
