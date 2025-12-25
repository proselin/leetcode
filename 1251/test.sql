-- SELECT u.product_id,
--        ROUND(
--                CAST(SUM(u.units * p.price) AS FLOAT) / SUM(u.units),
--                2
--        ) AS average_price
-- FROM UnitsSold u
--          LEFT JOIN Prices p
--                    ON u.product_id = p.product_id
--                        AND u.purchase_date >= p.start_date
--                        AND u.purchase_date <= p.end_date
--
-- GROUP BY u.product_id;



SELECT p.product_id,
       COALESCE(
               ROUND(
                       CAST(SUM(u.units * p.price) AS FLOAT) / SUM(u.units),
                       2
               ), 0) AS average_price
FROM  Prices p
          LEFT JOIN UnitsSold u
                    ON u.product_id = p.product_id
                        AND u.purchase_date >= p.start_date
                        AND u.purchase_date <= p.end_date

GROUP BY p.product_id;