// function Button({text}){
//   //return <button>Click Me</button> // for single line return 



//     /*
//     return(
//         <button>
//             Click Me               // for multi line return statements
//         </button>
//     )
//     */
//     return(
//         <button
//         className={`px-4 py-2 ${getButtonStyling(styleType)}`}>
//          {text}  {isEvenOrOdd(4)}              
//         </button>
//     )
// }
// function isEvenOrOdd(num){
//     return num % 2 === 0 ? "Even" : "Odd";
// }
import getButtonStyling from "./getButtonStyleType";
function Button({ buttonType, styleType,text,onClickHandler}){
    return(
        <button
             type={buttonType}
             onClick={onClickHandler}
              className={`px-4 py-2 ${getButtonStyling(styleType)}`}>
                {text}
        </button>
    );
}


export default Button;