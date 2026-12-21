echo "Enter a string:"
read str

upper=$(echo "$str" | tr "a-z" "A-Z")
lower=$(echo "$str" | tr "A-Z" "a-z")

echo "Uppercase string is: $upper"
echo "Lowercase string is: $lower"

