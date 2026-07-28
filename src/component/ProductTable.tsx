import { Table, Tag, Typography } from "antd";

const { Title } = Typography;

interface Product {
  key: number;
  productName: string;
  category: string;
  price: number;
  stock: number;
}

const productData: Product[] = [
  {
    key: 1,
    productName: "Laptop",
    category: "Electronics",
    price: 45000,
    stock: 15,
  },
  {
    key: 2,
    productName: "Mouse",
    category: "Accessories",
    price: 850,
    stock: 8,
  },
  {
    key: 3,
    productName: "Keyboard",
    category: "Accessories",
    price: 2500,
    stock: 0,
  },
  {
    key: 4,
    productName: "Monitor",
    category: "Electronics",
    price: 12000,
    stock: 18,
  },
  {
    key: 5,
    productName: "USB Flash Drive",
    category: "Storage",
    price: 600,
    stock: 4,
  },
];

const columns = [
  {
    title: "Product Name",
    dataIndex: "productName",
    key: "productName",
  },
  {
    title: "Category",
    dataIndex: "category",
    key: "category",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    render: (price: number) => `₱${price.toLocaleString()}`,
  },
  {
    title: "Stock Quantity",
    dataIndex: "stock",
    key: "stock",
  },
  {
    title: "Availability Status",
    key: "status",
    render: (_: unknown, record: Product) => {
      if (record.stock > 10) {
        return <Tag color="green">Available</Tag>;
      }

      if (record.stock >= 1) {
        return <Tag color="orange">Low Stock</Tag>;
      }

      return <Tag color="red">Out of Stock</Tag>;
    },
  },
];

function ProductTable() {
  return (
    <div style={{ padding: "30px" }}>
      <Title level={2}>Product Information Table</Title>

      <Table
        columns={columns}
        dataSource={productData}
        bordered
        pagination={false}
      />
    </div>
  );
}

export default ProductTable;