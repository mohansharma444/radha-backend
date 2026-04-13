function Wishlist({ wishlist, setWishlist }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">❤️ Wishlist</h1>

      {wishlist.length === 0 ? (
        <p>No items yet 😢</p>
      ) : (
        wishlist.map((item, i) => (
          <div key={i} className="flex justify-between mt-4">
            <span>{item.name}</span>
            <span>₹{item.price}</span>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;