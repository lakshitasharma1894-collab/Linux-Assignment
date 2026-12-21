#!/bin/bash

count=0

echo "Enter 10 numbers:"

for ((i=0; i<10; i++))
do
    read arr[$i]
done

for ((i=0; i<10; i++))
do
    num=${arr[$i]}
    flag=0

    if [ $num -lt 2 ]
    then
        flag=1
    else
        for ((j=2; j*j<=num; j++))
        do
            if [ $((num % j)) -eq 0 ]
            then
                flag=1
                break
            fi
        done
    fi

    if [ $flag -eq 0 ]
    then
        count=$((count + 1))
    fi
done

echo "Total prime numbers are: $count"
