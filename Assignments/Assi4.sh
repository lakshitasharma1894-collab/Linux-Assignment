echo "Subject One Marks"
read m1

echo "Subject Two Marks"
read m2

echo "Subject Three Marks"
read m3

total=$((m1+m2+m3))
percentage=$((total*100/300))

echo "Total Marks are $total"
echo "Percentage is $percentage %"

