
#!/bin/bash

echo "Enter 10 numbers:"

for ((i=0; i<10; i++))
do
    read arr[$i]
done

# Sorting in ascending order
for ((i=0; i<10; i++))
do
    for ((j=0; j<9-i; j++))
    do
        if [ ${arr[$j]} -gt ${arr[$((j+1))]} ]
        then
            temp=${arr[$j]}
            arr[$j]=${arr[$((j+1))]}
            arr[$((j+1))]=$temp
        fi
    done
done

echo "Numbers in ascending order are:"

for ((i=0; i<10; i++))
do
    echo -n "${arr[$i]} "
done

echo
