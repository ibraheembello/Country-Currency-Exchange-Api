#!/bin/bash

# API Testing Script
# Usage: bash test-api.sh [BASE_URL]
# Example: bash test-api.sh http://localhost:3000

BASE_URL=${1:-http://localhost:3000}

echo "========================================="
echo "Testing Country Exchange API"
echo "Base URL: $BASE_URL"
echo "========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Check status before refresh
echo -e "${YELLOW}Test 1: GET /status (before refresh)${NC}"
curl -s -X GET "$BASE_URL/status" | jq .
echo ""
echo ""

# Test 2: Refresh countries
echo -e "${YELLOW}Test 2: POST /countries/refresh${NC}"
curl -s -X POST "$BASE_URL/countries/refresh" | jq .
echo ""
echo ""

# Wait for refresh to complete
echo "Waiting 5 seconds for data processing..."
sleep 5
echo ""

# Test 3: Get all countries
echo -e "${YELLOW}Test 3: GET /countries (all)${NC}"
curl -s -X GET "$BASE_URL/countries" | jq '. | length'
echo ""
echo ""

# Test 4: Filter by region (Africa)
echo -e "${YELLOW}Test 4: GET /countries?region=Africa${NC}"
curl -s -X GET "$BASE_URL/countries?region=Africa" | jq '.[0:2]'
echo ""
echo ""

# Test 5: Filter by currency (USD)
echo -e "${YELLOW}Test 5: GET /countries?currency=USD${NC}"
curl -s -X GET "$BASE_URL/countries?currency=USD" | jq '.[0:2]'
echo ""
echo ""

# Test 6: Sort by GDP
echo -e "${YELLOW}Test 6: GET /countries?sort=gdp_desc${NC}"
curl -s -X GET "$BASE_URL/countries?sort=gdp_desc" | jq '.[0:3] | .[] | {name, estimated_gdp}'
echo ""
echo ""

# Test 7: Get specific country
echo -e "${YELLOW}Test 7: GET /countries/Nigeria${NC}"
curl -s -X GET "$BASE_URL/countries/Nigeria" | jq .
echo ""
echo ""

# Test 8: Get status after refresh
echo -e "${YELLOW}Test 8: GET /status (after refresh)${NC}"
curl -s -X GET "$BASE_URL/status" | jq .
echo ""
echo ""

# Test 9: Get summary image
echo -e "${YELLOW}Test 9: GET /countries/image${NC}"
curl -s -X GET "$BASE_URL/countries/image" -o test-summary.png
if [ -f test-summary.png ]; then
    echo -e "${GREEN}✓ Image downloaded successfully (test-summary.png)${NC}"
    ls -lh test-summary.png
else
    echo -e "${RED}✗ Image download failed${NC}"
fi
echo ""
echo ""

# Test 10: Test 404 error
echo -e "${YELLOW}Test 10: GET /countries/NonExistentCountry (404 test)${NC}"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/countries/NonExistentCountry")
RESPONSE=$(curl -s -X GET "$BASE_URL/countries/NonExistentCountry")
echo "HTTP Status: $HTTP_CODE"
echo "$RESPONSE" | jq .
if [ "$HTTP_CODE" = "404" ]; then
    echo -e "${GREEN}✓ 404 error handling works correctly${NC}"
else
    echo -e "${RED}✗ Expected 404, got $HTTP_CODE${NC}"
fi
echo ""
echo ""

# Test 11: Delete a country
echo -e "${YELLOW}Test 11: DELETE /countries/Antarctica${NC}"
curl -s -X DELETE "$BASE_URL/countries/Antarctica" | jq .
echo ""
echo ""

# Test 12: Verify deletion
echo -e "${YELLOW}Test 12: GET /countries/Antarctica (verify deletion)${NC}"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/countries/Antarctica")
echo "HTTP Status: $HTTP_CODE"
if [ "$HTTP_CODE" = "404" ]; then
    echo -e "${GREEN}✓ Country deleted successfully${NC}"
else
    echo -e "${RED}✗ Country still exists${NC}"
fi
echo ""
echo ""

echo "========================================="
echo -e "${GREEN}All tests completed!${NC}"
echo "========================================="