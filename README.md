# 🎮 Emoji Memory Game

An interactive emoji-based memory matching game built with HTML, CSS, and JavaScript.

## Features

✨ **Three Difficulty Levels**
- Easy (4x4 grid) - 8 pairs
- Medium (4x6 grid) - 12 pairs
- Hard (6x6 grid) - 18 pairs

🎯 **Game Statistics**
- Move counter
- Match counter
- Timer to track gameplay duration

💡 **Special Features**
- Hint system (reveals a matching pair for 2 seconds)
- Smooth animations and visual feedback
- Win modal with final statistics
- Responsive design for mobile and desktop

## How to Play

1. **Start the Game**: Click on a difficulty level button
2. **Match Pairs**: Click cards to reveal emojis and find matching pairs
3. **Complete the Game**: Match all pairs to win!
4. **Use Hints**: Click the hint button if you need help (limited to 1 per game)
5. **New Game**: Click "New Game" to start fresh

## Game Rules

- Click on cards to flip them and reveal emojis
- When you flip two cards with matching emojis, they stay revealed (matched)
- If the cards don't match, they flip back after a short delay
- The goal is to match all pairs with the minimum number of moves
- Time is tracked to challenge yourself for faster completion

## Technologies Used

- **HTML5**: Game structure and layout
- **CSS3**: Styling, animations, and responsive design
- **JavaScript (ES6)**: Game logic and interactivity

## File Structure

```
emoji-gamee/
├── index.html      # Main HTML file
├── styles.css      # Game styling and animations
├── script.js       # Game logic and functionality
└── README.md       # This file
```

## Game Statistics

The game tracks:
- **Moves**: Total number of card flips (counted every 2 flips)
- **Matches**: Number of matched pairs found
- **Time**: Duration of the game session

## Responsive Design

The game is optimized for:
- Desktop browsers (1920x1080 and above)
- Tablets (768px and above)
- Mobile phones (320px and above)

Grid sizes adjust automatically based on screen size and difficulty level.

## Future Enhancements

- High score leaderboard
- Sound effects and background music
- Difficulty presets with different emoji categories
- Multiplayer mode
- Dark mode theme
- Local storage for game statistics

## License

This project is open source and available under the MIT License.

## Author

Created by madhu1662006

---

**Enjoy the game and happy matching! 🎉**