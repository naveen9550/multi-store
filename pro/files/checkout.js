function completePurchase(orderDetails) {
    const email = localStorage.getItem('email'); 
    if (!email) {
        alert('No user logged in.');
        return;
    }
    const orderHistoryKey = `orderHistory_${email}`;
    const orders = JSON.parse(localStorage.getItem(orderHistoryKey)) || [];
    const newOrder = {
        date: new Date().toLocaleString(),
        total: orderDetails.total,
        items: orderDetails.items 
    };
    orders.push(newOrder);
    localStorage.setItem(orderHistoryKey, JSON.stringify(orders)); 
    window.location.href = 'order-history.html';
}
