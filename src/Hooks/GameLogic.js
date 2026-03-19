import { useState, useEffect } from "react";

export const useGameLogic = (cardItems) => {
    const [cards, setCards] = useState([]);
    const [flippedcards, setFlippedcards] = useState([]);
    const [matchedcards, setMatchedcards] = useState([]);
    const [locked, setLocked] = useState(false);
    const [score, setScore] = useState(0);
    const [moves, setMoves] = useState(0);

    const shuffleArray = (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    };
    const InitializeGame = () => {
        const shuffledCards = shuffleArray(cardItems)
        const finalCards = shuffledCards.map((value, index) => (
            {
                id: index,
                value,
                isFlipped: false,
                isMatched: false
            }
        ))
        setCards(finalCards);
        setScore(0)
        setMoves(0)
        setFlippedcards([])
        setMatchedcards([])
        setLocked(false)
    }

    useEffect(() => {
        InitializeGame()
    }, [])

    const HandleCardClick = (card) => {

        if (card.isFlipped === true || card.isMatched === true || locked === true || flippedcards.length === 2) {
            return;
        }


        const UpadatedCards = cards.map((c) => {
            if (card.id === c.id) {
                return { ...c, isFlipped: true }
            }
            else {
                return c
            }
        })

        setCards(UpadatedCards)

        const newFlippedCards = [...flippedcards, card.id];

        setFlippedcards(newFlippedCards);

        if (flippedcards.length === 1) {
            setLocked(true)
            const firstCard = cards[flippedcards[0]];
            if (firstCard.value === card.value) {
                setScore((prev) => prev + 1)
                setTimeout(() => {
                    setMatchedcards((prev) => [...prev, firstCard.id, card.id]);

                    setCards((prev) => prev.map((c) => {
                        if (c.id === card.id || c.id === firstCard.id) {
                            return { ...c, isMatched: true };
                        }
                        else { return c }

                    }))
                    setFlippedcards([]);
                    setLocked(false);
                }, 500);
            }

            else {
                setTimeout(() => {

                    const flippedBackCards = UpadatedCards.map((c) => {
                        if (flippedcards.includes(c.id) || c.id === card.id) {
                            return { ...c, isFlipped: false };
                        }
                        else {
                            return c
                        }
                    })
                    setCards(flippedBackCards)
                    setFlippedcards([])
                    setLocked(false);
                }, 1000);
            }
            setMoves((prev) => prev + 1)
        }




    }

    const HandleButtonClick = () => {

        InitializeGame()
    }
    const wingame = matchedcards.length === cardItems.length;

    return {
        cards, score, moves, InitializeGame, HandleButtonClick, HandleCardClick, wingame
    }
}