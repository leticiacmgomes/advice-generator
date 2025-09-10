import dividerMobile from '../assets/images/pattern-divider-mobile.svg'
import dividerDesktop from '../assets/images/pattern-divider-desktop.svg'
import iconDice from '../assets/images/icon-dice.svg'

import './AdviceBox.css'

export const AdviceBox = ({ currentAdvice, getRandomAdvice }) => {
    const {id, advice} = currentAdvice
    
    return (
        <div className='advice-box'>
            <h1>advice #{id}</h1>
            <p>"{advice}"</p>
            <picture>
                <source media="(min-width: 500px)" srcset={dividerDesktop} />
                <img src={dividerMobile} alt="Pattern divider" />
            </picture>
            <button onClick={getRandomAdvice}>
                <img src={iconDice} alt="Icon dice" />
            </button>
        </div>
    )
}