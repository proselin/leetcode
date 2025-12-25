-- Tạo bảng Prices
CREATE TABLE Prices (
                        product_id INT,
                        start_date DATE,
                        end_date DATE,
                        price INT,
                        PRIMARY KEY (product_id, start_date, end_date)
);

-- Tạo bảng UnitsSold
CREATE TABLE UnitsSold (
                           product_id INT,
                           purchase_date DATE,
                           units INT
);

-- Thêm dữ liệu vào bảng Prices
INSERT INTO Prices (product_id, start_date, end_date, price) VALUES
                                                                 (1, '2019-02-17', '2019-02-28', 5),
                                                                 (1, '2019-03-01', '2019-03-22', 20),
                                                                 (2, '2019-02-01', '2019-02-20', 15),
                                                                 (2, '2019-02-21', '2019-03-31', 30);

-- Thêm dữ liệu vào bảng UnitsSold
INSERT INTO UnitsSold (product_id, purchase_date, units) VALUES
                                                             (1, '2019-02-25', 100),
                                                             (1, '2019-03-01', 15),
                                                             (2, '2019-02-10', 200),
                                                             (2, '2019-03-22', 30);