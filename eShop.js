const mongoose = require('mongoose');

// --- CẤU HÌNH KẾT NỐI (Câu 1) ---
const DB_URL = "mongodb://127.0.0.1:27017/eShop";

// Định nghĩa cấu trúc Đơn hàng (Schema)
const orderSchema = new mongoose.Schema({
    orderid: Number,
    products: [{
        product_id: String,
        product_name: String,
        size: String,
        price: Number,
        quantity: Number
    }],
    total_amount: Number,
    delivery_address: String
}, { collection: 'OrderCollection' }); // Tên Collection theo đề bài

const Order = mongoose.model('Order', orderSchema);

async function main() {
    try {
        // 1. Kết nối tới MongoDB
        await mongoose.connect(DB_URL);
        console.log("✅ 1. Đã kết nối tới database eShop");

        // Xóa dữ liệu cũ để mỗi lần chạy bài tập không bị trùng dữ liệu
        await Order.deleteMany({});

        // 2. Thêm dữ liệu (Insert)
        const sampleData = {
            orderid: 1,
            products: [
                { product_id: "quanau", product_name: "quan au", size: "XL", price: 10, quantity: 1 },
                { product_id: "somi", product_name: "ao so mi", size: "XL", price: 10.5, quantity: 2 }
            ],
            total_amount: 31,
            delivery_address: "Hanoi"
        };
        await Order.create(sampleData);
        console.log("✅ 2. Đã thêm đơn hàng mẫu thành công");

        // 3. Chỉnh sửa (Edit delivery_address theo orderid)
        await Order.updateOne({ orderid: 1 }, { delivery_address: "Ho Chi Minh City" });
        console.log("✅ 3. Đã đổi địa chỉ đơn hàng số 1 thành Ho Chi Minh City");

        // 5. Đọc dữ liệu và hiển thị dạng bảng (Read)
        console.log("\n--- 5. BẢNG DANH SÁCH SẢN PHẨM ---");
        console.log("No | Product name | Price | Quantity | Total");
        
        const allOrders = await Order.find();
        let totalAllOrders = 0; // Biến dùng cho câu 6
        let totalSomiCount = 0; // Biến dùng cho câu 7

        allOrders.forEach(order => {
            // Duyệt qua từng sản phẩm trong mảng products
            order.products.forEach((p, index) => {
                const lineTotal = p.price * p.quantity;
                console.log(`${index + 1}  | ${p.product_name.padEnd(12)} | ${p.price}   | ${p.quantity}        | ${lineTotal}`);
                
                // Câu 7: Nếu là 'somi' thì cộng dồn số lượng
                if (p.product_id === "somi") {
                    totalSomiCount += p.quantity;
                }
            });
            // Câu 6: Cộng dồn total_amount của đơn hàng
            totalAllOrders += order.total_amount;
        });

        // 6. Tính tổng tiền (Calculate)
        console.log(`\n✅ 6. Tổng số tiền của tất cả đơn hàng: ${totalAllOrders}`);

        // 7. Thống kê sản phẩm 'somi' (Count)
        console.log(`✅ 7. Tổng số lượng sản phẩm 'somi' bán được: ${totalSomiCount}`);

        // 4. Xóa một đơn hàng (Remove) - Tôi để cuối cùng để các lệnh trên chạy được
        // await Order.deleteOne({ orderid: 1 });
        // console.log("✅ 4. Đã chạy lệnh xóa đơn hàng (đã comment để bạn xem kết quả)");

    } catch (err) {
        console.error("❌ Có lỗi xảy ra:", err);
    } finally {
        mongoose.disconnect();
    }
}

main();