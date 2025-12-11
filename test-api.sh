#!/bin/bash

echo "🚀 Starting Next.js server..."
npm run dev > /dev/null 2>&1 &
SERVER_PID=$!

sleep 5

echo "✅ Testing API endpoints..."
echo ""

echo "1️⃣  GET /api/health"
curl -s http://localhost:3000/api/health
echo -e "\n"

echo "2️⃣  GET /api/products"
curl -s http://localhost:3000/api/products | head -c 200
echo -e "...\n"

echo "3️⃣  GET /api/products/1"
curl -s http://localhost:3000/api/products/1 | head -c 200
echo -e "...\n"

echo "4️⃣  GET /api/products/999 (should fail)"
curl -s http://localhost:3000/api/products/999
echo -e "\n"

echo "5️⃣  GET /api/cart"
curl -s http://localhost:3000/api/cart
echo -e "\n"

echo "6️⃣  POST /api/cart"
curl -s -X POST http://localhost:3000/api/cart \
  -H "Content-Type: application/json" \
  -d '{"id":"1","name":"Test Product","quantity":1}'
echo ""

echo "🛑 Stopping server..."
kill $SERVER_PID

echo "✅ All API tests completed!"
