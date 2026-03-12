import React from "react";

function Recipescard({ recipe, addToCart }) {



    return (
        <div style={{
            width: "20em",
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "10px",
            margin: "10px",
            boxShadow: "10 4px 10px rgba(0,0,0,0.1)",
            transition: "transform 0.3s",
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center"

        }}>
            <h3 style={{ textAlign: 'center' }}>{recipe.name}</h3>
            <img src={recipe.image} alt="hi" width="100%" style={{ borderRadius: "12px" }} />
            <p><b>Calories:{recipe.caloriesPerServing}</b></p>
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}
            >
                <span style={{ color: "#555", fontWeight: "500", marginLeft: '100px' }}>
                    {recipe.cuisine}
                </span>

                <span
                    style={{
                        backgroundColor: "#ffa41c",
                        padding: "3px 8px",
                        borderRadius: "6px",
                        color: "white",
                        fontSize: "14px",
                        fontWeight: "bold",
                        marginLeft: "60px"
                    }}
                >
                    ⭐ {recipe.rating}
                </span>
            </div>

            <button style={{
                borderRadius: '8px', backgroundColor: '#ffd814', padding: '5px 15px'
            }} onClick={() => addToCart(recipe)}>Add to Cart</button>
        </div >
    )
}
export default Recipescard;