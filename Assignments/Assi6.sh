echo "Enter Age of Student One"
read a

echo "Enter Age of Student Two"
read b

echo "Enter Age of Student Three"
read c

if [ $a -gt $b ] && [ $a -gt $c ]
then
        eldest=$a
elif [ $b -gt $a ] && [ $b -gt $c ]
then
        eldest=$b
else
        eldest=$c
fi

if [ $a -lt $b ] && [ $a -lt $c ]
then
        youngest=$a
elif [ $b -lt $a ] && [ $b -lt $c ]
then
        youngest=$b
else
        youngest=$c
fi

diff=$((eldest-youngest))

echo "Youngest Age is $youngest"
echo "Eldest Age is $eldest"
echo "Difference is $diff"
