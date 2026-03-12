import React from "react";
import Recipescard from "./recipecard";
import "bootstrap/dist/css/bootstrap.min.css";

function Recipes() {
    const [recipes, setrecipes] = React.useState([]);
    const [showCart, setShowCart] = React.useState(false);
    const [cartItems, setCartItems] = React.useState([]);
    const [search, setSearch] = React.useState("");

    React.useEffect(() => {
        fetch("https://dummyjson.com/recipes")
            .then((res) => res.json())
            .then((data) => {
                setrecipes(data.recipes);
            });


    }, []);
    function addToCart(recipe) {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === recipe.id);

            if (existing) {
                return prev.map((item) =>
                    item.id === recipe.id
                        ? { ...item, qty: item.qty + 1 }
                        : item
                );
            } else {
                return [...prev, { ...recipe, qty: 1 }];
            }
        });
    }

    function increaseQty(id) {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    }
    function decreaseQty(id) {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, qty: item.qty - 1 } : item
                )
                .filter((item) => item.qty > 0)
        );
    }


    const navbarStyle = {
        position: "sticky",
        top: "5px",
        backgroundColor: "#ff6b35",
        color: "white",
        padding: "1rem",
        display: "flex",
        borderRadius: "10px",
        zIndex: "1000",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        marginBottom: "20px",
    };

    const headingStyle = {
        margin: 0,
        textAlign: "center",
        width: "100%",
        fontFamily: "Arial, sans-serif",
    };

    const pageStyle = {

        minHeight: "200vh",
    };
    const buttonStyle = {
        backgroundColor: "#ffd814",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer",
        position: 'fixed',
        top: '20px',
        right: '10px',
    }
    const filteredRecipes = recipes.filter((recipe) =>
        recipe.name.toLowerCase().includes(search.toLowerCase())
    );
    const searchStyle = {
        padding: "8px",
        borderRadius: "6px",
        border: "none",
        marginRight: "120px"
    };
    function removeItem(id) {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
    }


    return (
        <div style={pageStyle}>
            <div style={navbarStyle}>
                <h1 style={headingStyle}>Recipes Hub</h1>
                <input type="text" placeholder="Search recipes..." value={search} onChange={(e) => setSearch(e.target.value)} style={searchStyle} />
                <button
                    style={buttonStyle}
                    onClick={() => setShowCart(!showCart)}
                >
                    Cart ({cartItems.length})
                </button>

            </div>

            <div style={{ display: "flex" }}>
                <div
                    style={{
                        width: showCart ? "80%" : "100%",
                        transition: "0.3s"
                    }}
                    className="p-0 bg-light d-flex flex-wrap justify-content-evenly"
                >
                    {filteredRecipes.map((reci) => {
                        return <Recipescard key={reci.id} recipe={reci} addToCart={addToCart} />;
                    })}
                </div>
                {showCart && (
                    <div
                        style={{
                            width: "20%",
                            backgroundColor: "#f5f5f5",
                            padding: "10px",
                            borderLeft: "2px solid #ddd",
                            height: "100vh",
                            position: "fixed",
                            top: "70px",
                            right: "0",
                            overflowY: "auto"
                        }}
                    >
                        <h3>Cart Items:</h3>

                        {cartItems.length === 0 ? (
                            <p>No items</p>
                        ) : (
                            cartItems.map((item) => (
                                <div key={item.id} style={{ marginBottom: "5px" }}>
                                    <p>{item.name}</p>
                                    <button onClick={() => decreaseQty(item.id)} style={{ border: 'none' }}>-</button>

                                    <span style={{ margin: "0 10px" }}>{item.qty}</span>

                                    <button onClick={() => increaseQty(item.id)} style={{ border: 'none' }}>+</button>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        style={{
                                            marginLeft: "10px",
                                            backgroundColor: "#ff4d4d",
                                            border: "none",
                                            padding: "4px 8px",
                                            borderRadius: "4px",
                                            color: "white",
                                            cursor: "pointer"
                                        }}
                                    >
                                        Remove
                                    </button>

                                </div>

                            ))

                        )}
                        <button style={{ backgroundColor: '#ffa41c', position: 'sticky', bottom: '10px', right: '10px', padding: '5px 10px', borderRadius: '5px', border: 'none' }}>Order Now</button>
                    </div>
                )}


            </div>

        </div >
    );
}
export default Recipes;
