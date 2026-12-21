#!/bin/bash

echo "Enter first number:"
read num1

echo "Enter second number:"
read num2

echo "Enter operator (+, -, *, /):"
read op

case $op in
    +)
        result=$((num1 + num2))
        ;;
    -)
        result=$((num1 - num2))
        ;;
    \*)
        result=$((num1 * num2))
        ;;
    /)
        if [ $num2 -eq 0 ]
        then
            echo "Division by zero is not allowed"
            exit 1
        fi
        result=$((num1 / num2))
        ;;
    *)
        echo "Invalid operator"
        exit 1
        ;;
esac

echo "Result is: $result"
