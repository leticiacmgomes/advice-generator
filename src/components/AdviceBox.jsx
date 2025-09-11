import dividerMobile from '../assets/images/pattern-divider-mobile.svg'
import dividerDesktop from '../assets/images/pattern-divider-desktop.svg'
import iconDice from '../assets/images/icon-dice.svg'
import iconCopy from '../assets/images/icon-copy.svg'

import './AdviceBox.css'

export const AdviceBox = ({ currentAdvice, getRandomAdvice }) => {
    const {id, advice} = currentAdvice

    const copyAdvice = () => {
        navigator.clipboard.writeText(advice)
        alert('Copiado para área de transferência!')
    }

    return (
        <div className='advice-box'>
            <h1>advice #{id}</h1>
            <p>"{advice}"</p>
            <picture>
                <source media="(min-width: 500px)" srcset={dividerDesktop} />
                <img src={dividerMobile} alt="Pattern divider" />
            </picture>
            <button className='button-dice' onClick={getRandomAdvice}>
                <img src={iconDice} alt="Icon dice" />
            </button>
            <button className='button-copy' onClick={copyAdvice}>
                <img src={iconCopy} alt="Icon copy" />
            </button>
        </div>
    )
}