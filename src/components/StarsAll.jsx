import Star from "./Star"

function StarsAll({userRating , setUserRating , hover , setHover }) {
    function selectStar(s){
        setUserRating(s)
    }
    function hoverStar(s){
        setHover(s)
    }
    function LeaveStar(){
        setHover(userRating)
    }
    return (
        <>
            <div style={{display:'flex',alignItems:'center',gap:'1px'}}>
                {Array.from({length:10},(_,i) => (
                    <Star key={i}
                    userRating={userRating}
                    setUserRating={setUserRating}
                    selectStar={() => selectStar(i+1)}
                    hoverStar={() => hoverStar(i+1)}
                    LeaveStar={LeaveStar}
                    full={hover? hover>=i+1 : userRating>=i+1}
                    />
                ))}

                <p style={{marginLeft:'10px',fontSize:'15px'}}>{hover?hover:userRating}</p>
            </div>
        </>
    )
}

export default StarsAll
