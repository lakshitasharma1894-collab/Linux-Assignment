// All assignment content lives here. Add or edit items and the page updates itself.
const assignments = [
 {
  "title": "Assignment 1",
  "items": [
   {
    "n": "Q1",
    "q": "1. Verify that you are in your home directory.",
    "label": "Command",
    "cmd": "pwd",
    "out": "/c/Users/user"
   },
   {
    "n": "Q2",
    "q": "2. Make the directory “adir”.",
    "label": "Command",
    "cmd": "mkdir adir",
    "out": "(no output)"
   },
   {
    "n": "Q3",
    "q": "3. List the files in the current directory to verify that the directory “adir” has been made correctly.",
    "label": "Command",
    "cmd": "ls",
    "out": "'3D Objects'/\nASSIGNMENT9.HTML\nAppData/\n'Application Data'@\n'Assignment 6.html'\nContacts/\nCookies@\nDesktop/\nDocuments/\nDownloads/\nFavorites/\nHOME.HTML\nLinks/\nLinux/\nList.html\n'Local Settings'@\nMusic/\n'My Documents'@\nNIRMAL.html\nNTUSER.DAT\nNTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TM.blf\nNTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TMContainer00000000000000000001.regtrans-ms\nNTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TMContainer00000000000000000002.regtrans-ms\nNetHood@\n'Nirmal 10.html'\n'Nirmal Assignment 6.html'\n'Nirmal Soni assignment 10.html'\nOneDrive/\nPictures/\nPosition.html\nPrintHood@\nQ1.py\nRecent@\n'Saved Games'/\nSearches/\nSendTo@\n'Start Menu'@\nTemplates@\nVideos/\nadir/\n'assignment 10.html'\nassignment10.py\nassignment4.py\ncommands/\ndir1/\n'first file.html'\nntuser.dat.LOG1\nntuser.dat.LOG2\nntuser.ini"
   },
   {
    "n": "Q4",
    "q": "4. Change directory to “adir”.",
    "label": "Command",
    "cmd": "cd adir",
    "out": "(no output)"
   },
   {
    "n": "Q5",
    "q": "5. Verify that you have succeeded in changing the “adir” directory.",
    "label": "Command",
    "cmd": "pwd",
    "out": "/c/Users/user/adir"
   },
   {
    "n": "Q6",
    "q": "6. Create the file “testfile” and put your name and address in it.",
    "label": "Command",
    "cmd": "touch testfile\ncat >> testfile\nName :Lakshita\nAddress : Ajmer",
    "out": "(no output)"
   },
   {
    "n": "Q7",
    "q": "7. Verify that the file “testfile” exists.",
    "label": "Command",
    "cmd": "ls",
    "out": "testfile"
   },
   {
    "n": "Q8",
    "q": "8. Display the contents of the file “testfile” on screen.",
    "label": "Command",
    "cmd": "cat testfile",
    "out": "Name :Lakshita\nAddress : Ajmer"
   },
   {
    "n": "Q9",
    "q": "9. Make a copy of the file “testfile” to another file named as “Secondfile”.",
    "label": "Command",
    "cmd": "cp testfile Secondfile",
    "out": "(no output)"
   },
   {
    "n": "Q10",
    "q": "10. Verify that the files “testfile” and “Secondfile” both exists.",
    "label": "Command",
    "cmd": "ls",
    "out": "Secondfile  testfile"
   },
   {
    "n": "Q11",
    "q": "11. Display the contents of both files.",
    "label": "Command",
    "cmd": "cat testfile Secondfile",
    "out": "Name : Lakshita Sharma\nAddress : Ajmer\nName : Lakshita Sharma\nAddress : Ajmer"
   },
   {
    "n": "Q12",
    "q": "12. Delete the file “testfile”.",
    "label": "Command",
    "cmd": "rm testfile",
    "out": "(no output)"
   },
   {
    "n": "Q13",
    "q": "13. Verify that the “testfile” has been deleted.",
    "label": "Command",
    "cmd": "ls",
    "out": "Secondfile"
   },
   {
    "n": "Q14",
    "q": "14. Clear the screen.",
    "label": "Command",
    "cmd": "clear",
    "out": "(no output)"
   },
   {
    "n": "Q15",
    "q": "15. Rename “Secondfile” to “thefile”.",
    "label": "Command",
    "cmd": "mv Secondfile thefile\nls",
    "out": "thefile"
   },
   {
    "n": "Q16",
    "q": "16. Make a directory name as “Decole”. And copy “thefile” in “Decole” directory.",
    "label": "Command",
    "cmd": "mkdir Decole\nls\ncp thefile Decole/",
    "out": "Decole/  thefile"
   },
   {
    "n": "Q17",
    "q": "17. Remove “thefile” from the current directory.",
    "label": "Command",
    "cmd": "rm thefile",
    "out": "(no output)"
   },
   {
    "n": "Q18",
    "q": "18. Verify that the “thefile” has been removed.",
    "label": "Command",
    "cmd": "ls",
    "out": "'3D Objects'/           Linux/\nASSIGNMENT9.HTML        List.html\nAppData/                'Local Settings'@\n'Application Data'@     Music/\n'Assignment 6.html'     'My Documents'@\nCity                    NIRMAL.html\nContacts/               NTUSER.DAT\nCookies@                NTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TM.blf\nDecole/                 NTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TMContainer00000000000000000001.regtrans-ms\nDesktop/                NTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TMContainer00000000000000000002.regtrans-ms\nDocuments/              NetHood@\nDownloads/              'Nirmal 10.html'\nFavorites/              'Nirmal Assignment 6.html'\nHOME.HTML               'Nirmal Soni assignment 10.html'\nLinks/                  OneDrive/"
   },
   {
    "n": "Q19",
    "q": "19. Remove the directory “adir”.",
    "label": "Command",
    "cmd": "cd ..\nrm -r adir/",
    "out": "(no output)"
   },
   {
    "n": "Q20",
    "q": "20. Verify that “thefile” and “adir” are gone from your home directory.",
    "label": "Command",
    "cmd": "ls",
    "out": "'3D Objects'/\nASSIGNMENT9.HTML\nAppData/\n'Application Data'@\n'Assignment 6.html'\nContacts/\nCookies@\nDesktop/\nDocuments/\nDownloads/\nFavorites/\nHOME.HTML\nLinks/\nLinux/\nList.html\n'Local Settings'@\nMusic/\n'My Documents'@\nNIRMAL.html\nNTUSER.DAT\nNTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TM.blf\nNTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TMContainer00000000000000000001.regtrans-ms\nNTUSER.DAT{0a92886a-5610-11f0-8b47-345a601a9eb3}.TMContainer00000000000000000002.regtrans-ms\nNetHood@\n'Nirmal 10.html'\n'Nirmal Assignment 6.html'\n'Nirmal Soni assignment 10.html'\nOneDrive/\nPictures/\nPosition.html\nPrintHood@\nQ1.py\nRecent@\n'Saved Games'/\nSearches/\nSendTo@\n'Start Menu'@\nTemplates@\nVideos/\n'assignment 10.html'\nassignment10.py\nassignment4.py\ncommands/\ndir1/\n'first file.html'\nntuser.dat.LOG1\nntuser.dat.LOG2\nntuser.ini"
   },
   {
    "n": "Q21",
    "q": "21. Create hidden file named as “hiddenfile1”.",
    "label": "Command",
    "cmd": "touch .hiddenfile",
    "out": "(no output)"
   },
   {
    "n": "Q22",
    "q": "22. Create hidden directory named as “hiddenfolder”.",
    "label": "Command",
    "cmd": "mkdir .hiddenfolder",
    "out": "(no output)"
   },
   {
    "n": "Q23",
    "q": "23. Display all files and also display hidden files and directories.",
    "label": "Command",
    "cmd": "ls -a",
    "out": "./\n../\n.android/\n.bash_history\n.gradle/\n.hiddenfile\n.hiddenfolder/\n.skiko/"
   }
  ]
 },
 {
  "title": "Assignment 2",
  "items": [
   {
    "n": "Q1",
    "q": "1. Create a file named as “City” and write names of any 5 cities in it.",
    "label": "Command",
    "cmd": "cat > City\nAjmer\nJaipur\nUdaipur\nJodhpur\nKota",
    "out": "(no output)"
   },
   {
    "n": "Q2",
    "q": "2. Display the contents of “City” file.",
    "label": "Command",
    "cmd": "cat City",
    "out": "Ajmer\nJaipur\nUdaipur\nJodhpur\nKota"
   },
   {
    "n": "Q3",
    "q": "3. Append 5 cities in “City” file.",
    "label": "Command",
    "cmd": "cat >> City\nIndore\nBeawer\nMumbai\nDelhi\nShimla",
    "out": "(no output)"
   },
   {
    "n": "Q4",
    "q": "4. Display the contents of “City” file with line numbers.",
    "label": "Command",
    "cmd": "cat -n City",
    "out": "     1  Ajmer\n     2  Beawer\n     3  Jaipur\n     4  Manali\n     5  shimla\n     6  Indore\n     7  Mumbai\n     8  Delhi\n     9  Kota\n    10  Udaipur"
   },
   {
    "n": "Q5",
    "q": "5. Sort the contents of “City” file in ascending and descending order.",
    "label": "Command",
    "cmd": "sort -r City",
    "out": "shimla\nUdaipur\nMumbai\nManali\nKota\nJaipur\nIndore\nDelhi\nBeawer\nAjmer"
   },
   {
    "n": "Q6",
    "q": "6. Sort the contents of “City” file and redirect sorted output to another file (No changes in original file).",
    "label": "Command",
    "cmd": "sort City > Sorted City\ncat sorted City",
    "out": "jmer\nAjmer\nBeawer\nBeawer\nDelhi\nDelhi\nIndore\nIndore\nJaipur\nJaipur\nJodhpur\nJodhpur\nKota\nKota\nShimla\nShimla\nUdaipur\nUdaipur\n\nAjmer\nBeawer\nJaipur\nManali\nshimla\nIndore\nMumbai\nDelhi\nKota\nUdaipur"
   },
   {
    "n": "Q7",
    "q": "7. Copy “City” file to “City1” file which is present in “Decole” directory. (Using cp command)",
    "label": "Command",
    "cmd": "cp City Decole/City1",
    "out": "(no output)"
   },
   {
    "n": "Q8",
    "q": "8. Create alias of following commands: a. mkdir  b. ls –l  c. rmdir  d. rm –r",
    "label": "Command",
    "cmd": "alias md=\"mkdir\"\nmd alias\nalias ll=\"ls -l\"\nalias rd=\"rmdir\"\nalias rd=\"rm -r\"",
    "out": "(no output)"
   },
   {
    "n": "Q9",
    "q": "9. Display count of lines, words and characters in “City” file.",
    "label": "Command",
    "cmd": "wc City",
    "out": "10 10 67 City"
   },
   {
    "n": "Q10",
    "q": "10. Write a command to search a string in “City” file.",
    "label": "Command",
    "cmd": "grep \"Delhi\" City",
    "out": "Delhi"
   },
   {
    "n": "Q11",
    "q": "11. Write a command to display only top 3 lines of “City” file.",
    "label": "Command",
    "cmd": "head -n 3 City",
    "out": "Ajmer\nJaipur\nUdaipur"
   },
   {
    "n": "Q15a",
    "q": "15a. Display the date in the format  Date: dd/mm/yy",
    "label": "Command",
    "cmd": "date +\"%d/%m/%y\"",
    "out": "02/12/26"
   },
   {
    "n": "Q15b",
    "q": "15b. Display the time in the format  Time: hours:minutes:seconds",
    "label": "Command",
    "cmd": "date +\"%H:%M:%S\"",
    "out": "11:42:19"
   },
   {
    "n": "Q15c",
    "q": "15c. Display the date as  22-February-2022",
    "label": "Command",
    "cmd": "date -d \"2022-02-22\" +\"%d-%B-%Y\"",
    "out": "22-February-2022"
   },
   {
    "n": "Q15d",
    "q": "15d. Display the date as  Date: 22, Month: February, Year: 2022",
    "label": "Command",
    "cmd": "date -d \"2022-02-22\" +\"Date: %d, Month: %B, Year: %Y\"",
    "out": "Date: 22, Month: February, Year: 2022"
   },
   {
    "n": "Q15g",
    "q": "15g. Display the date as  Tuesday-February-22-2022",
    "label": "Command",
    "cmd": "date -d \"2022-02-22\" +\"%A-%B-%d-%Y\"",
    "out": "Tuesday-February-22-2022"
   },
   {
    "n": "Q16",
    "q": "16. Compress the “City” file.",
    "label": "Command",
    "cmd": "gzip City",
    "out": "(no output)"
   },
   {
    "n": "Q17",
    "q": "17. Decompress the “City” file.",
    "label": "Command",
    "cmd": "gzip -d City",
    "out": "(no output)"
   },
   {
    "n": "Q18a",
    "q": "18a. Calculate 20 + 30",
    "label": "Command",
    "cmd": "expr 20 + 30",
    "out": "50"
   },
   {
    "n": "Q18b",
    "q": "18b. Calculate 20 * 30",
    "label": "Command",
    "cmd": "expr 20 \\* 30",
    "out": "600"
   },
   {
    "n": "Q18c",
    "q": "18c. Calculate 10 % 5",
    "label": "Command",
    "cmd": "expr 10 % 5",
    "out": "0"
   },
   {
    "n": "Q18d",
    "q": "18d. Calculate 20 – 30",
    "label": "Command",
    "cmd": "expr 20 - 30",
    "out": "-10"
   },
   {
    "n": "Q18e",
    "q": "18e. Calculate 40 / 2",
    "label": "Command",
    "cmd": "expr 40 / 2",
    "out": "20"
   },
   {
    "n": "Q19a",
    "q": "19a. Display the prime factors of 10",
    "label": "Command",
    "cmd": "factor 10",
    "out": "10: 2 5"
   },
   {
    "n": "Q19b",
    "q": "19b. Display the prime factors of 6",
    "label": "Command",
    "cmd": "factor 6",
    "out": "6: 2 3"
   }
  ]
 },
 {
  "title": "Assignment 3",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input a three digit number and print sum of its digits.",
    "label": "Script",
    "cmd": "echo \"Enter three digit number\"\nread number\nsum=0\nwhile [ $number -gt 0 ]\ndo\n  digit=$((number%10))\n  sum=$((sum+digit))\n  number=$((number/10))\ndone\necho \"Sum of digits is $sum\"",
    "out": "$ ./Assi3.sh\nEnter three digit number\n123\nSum of digits is 6"
   }
  ]
 },
 {
  "title": "Assignment 4",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to marks of a student in 3 subjects and display his percentage.",
    "label": "Script",
    "cmd": "echo \"Subject One Marks\"\nread m1\necho \"Subject Two Marks\"\nread m2\necho \"Subject Three Marks\"\nread m3\ntotal=$((m1+m2+m3))\npercentage=$((total*100/300))\necho \"Total Marks are $total\"\necho \"Percentage is $percentage %\"",
    "out": "$ ./Assi4.sh\nSubject One Marks\n90\nSubject Two Marks\n80\nSubject Three Marks\n70\nTotal Marks are 240\nPercentage is 80 %"
   }
  ]
 },
 {
  "title": "Assignment 5",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input two numbers and print largest of them.",
    "label": "Script",
    "cmd": "echo \"Enter First Number\"\nread a\necho \"Enter Second Number\"\nread b\nif [ $a -gt $b ]\nthen\n  echo \" $a is a largest number \"\nelse\n  echo \" $b is a largest number \"\nfi",
    "out": "$ ./Assi5.sh\nEnter First Number\n56\nEnter Second Number\n65\n 65 is a largest number"
   }
  ]
 },
 {
  "title": "Assignment 6",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to accept the age of three students and find out the difference between the age of eldest and youngest student.",
    "label": "Script",
    "cmd": "echo \"Enter Age of Student One\"\nread a\necho \"Enter Age of Student Two\"\nread b\necho \"Enter Age of Student Three\"\nread c\nif [ $a -gt $b ] && [ $a -gt $c ]\nthen\n  eldest=$a\nelif [ $b -gt $a ] && [ $b -gt $c ]\nthen\n  eldest=$b\nelse\n  eldest=$c\nfi\nif [ $a -lt $b ] && [ $a -lt $b ]\nthen\n  youngest=$a\nelif [ $b -lt $a ] && [ $b -lt $c ]\nthen\n  youngest=$b\nelse\n  youngest=$c\nfi\ndiff=$((eldest-youngest))\necho \"Yougest Age is $youngest\"\necho \"Eldest Age is $eldest\"\necho \"Difference is $diff\"",
    "out": "$ ./Assi6.sh\nEnter Age of Student One\n23\nEnter Age of Student Two\n24\nEnter Age of Student Three\n22\nYougest Age is 23\nEldest Age is 24\nDifference is 1"
   }
  ]
 },
 {
  "title": "Assignment 7",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to accept an operator and two numbers from the user and display result.",
    "label": "Script",
    "cmd": "echo \"Enter First Number\"\nread a\necho \"Enter Second Number\"\nread b\necho \"Enter Operator (+,-,/,*)\"\nread op\ncase $op in\n  +) result=$((a+b)) ;;\n  -) result=$((a-b)) ;;\n  /) result=$((a/b)) ;;\n  \\*) result=$((a*b)) ;;\n  *) echo \"Invalid Operator\" ;;\nesac\necho \"Result For ($op) is $result\"",
    "out": "$ ./assi7.sh\nEnter First Number\n12\nEnter Second Number\n10\nEnter Operator (+,-,/,*)\n+\nResult For (+) is 22"
   }
  ]
 },
 {
  "title": "Assignment 8",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input a number and print its factorial.",
    "label": "Script",
    "cmd": "echo \"Enter a Number\"\nread num\ni=1\nfact=1\nwhile [ $i -le $num ]\ndo\n  fact=$((fact*i))\n  i=$((i+1))\ndone\necho \"Factorial of $num is $fact\"",
    "out": "$ ./Assi8.sh\nEnter a Number\n5\nFactorial of 5 is 120"
   }
  ]
 },
 {
  "title": "Assignment 9",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input a number and print its reverse.",
    "label": "Script",
    "cmd": "echo \"Enter a Number\"\nread num\nreverse=0\nwhile [ $num -gt 0 ]\ndo\n  remainder=$((num % 10))\n  reverse=$((reverse * 10 + remainder))\n  num=$((num / 10))\ndone\necho \"Reverse of $num is $reverse\"",
    "out": "$ ./assi9.sh\nEnter a Number\n123\nReverse of 0 is 321"
   }
  ]
 },
 {
  "title": "Assignment 10",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input 10 numbers in an array and sort them in ascending order.",
    "label": "Script",
    "cmd": "echo \"Enter 10 Numbers\"\nfor ((i=0 ; i<10 ; i++))\ndo\n  read arr[$i]\ndone\n#Sorting in ascending order\nfor ((i=0; i<10; i++))\ndo\n  for ((j=0; j<9-i; j++))\n  do\n    if [ ${arr[$j]} -gt ${arr[$((j+1))]} ]\n    then\n      temp=${arr[$j]}\n      arr[$j]=${arr[$((j+1))]}\n      arr[$((j+1))]=$temp\n    fi\n  done\ndone\necho \"Numbers in Ascending order are\"\nfor ((i=0; i<10; i++))\ndo\n  echo -n \"${arr[$i]} \"\ndone",
    "out": "$ ./assi10.sh\nEnter 10 Numbers\n10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nNumbers in Ascending order are\n1 2 3 4 5 6 7 8 9 10"
   }
  ]
 },
 {
  "title": "Assignment 11",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input 10 numbers in an array and find the count of prime numbers.",
    "label": "Script",
    "cmd": "count=0\necho \"Enter 10 Numbers\"\nfor ((i=0; i<10; i++))\ndo\n  read arr[$i]\ndone\nfor ((i=0; i<10; i++))\ndo\n  num=${arr[$i]}\n  flag=0\n  if [ $num -lt 2 ]\n  then\n    flag=1\n  else\n    for ((j=2; j*j<num; j++))\n    do\n      if [ $((num % j)) -eq 0 ]\n      then\n        flag=1\n        break\n      fi\n    done\n  fi\n  if [ $flag -eq 0 ]\n  then\n    count=$((count + 1))\n  fi\ndone\necho \"Total Prime Numbers are : $count\"",
    "out": "$ ./assi11.sh\nEnter 10 Numbers\n2\n4\n5\n7\n8\n11\n13\n15\n17\n20\nTotal Prime Numbers are : 7"
   }
  ]
 },
 {
  "title": "Assignment 12",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to concatenate two strings.",
    "label": "Script",
    "cmd": "echo \"Enter string one\"\nread str1\necho \"Enter String two\"\nread str2\nconcat=\"$str1$str2\"\necho \"Concatenation of two strings is $concat\"",
    "out": "$ ./assi12.sh\nEnter string one\nString1\nEnter String two\nString2\nConcatination of two strings is String1String2"
   }
  ]
 },
 {
  "title": "Assignment 13",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to convert a string into upper case and lower case.",
    "label": "Script",
    "cmd": "echo \"Enter a String\"\nread str\nupper=${str^^}\nlower=${str,,}\necho \"Uppercase String is $upper\"\necho \"Lowercase String is $lower\"",
    "out": "$ ./assi13.sh\nEnter a String\nString\nUppercase String is STRING\nLowercase String is string"
   }
  ]
 },
 {
  "title": "Assignment 14",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to print number is Armstrong or not.",
    "label": "Script",
    "cmd": "echo \"Enter a Number\"\nread num\ntemp=$num\nsum=0\nlen=${#num}\nwhile [ $temp -gt 0 ]\ndo\n  digit=$((temp%10))\n  power=$((digit**len))\n  sum=$((sum+power))\n  temp=$((temp/10))\ndone\nif [ $sum -eq $num ]\nthen\n  echo \"$num is Armstrong Number\"\nelse\n  echo \"$num is not a Armstrong Number\"\nfi",
    "out": "$ ./assi14.sh\nEnter a Number\n153\n153 is Armstrong Number\n\n$ ./assi14.sh\nEnter a Number\n50\n50 is not a Armstrong Number"
   }
  ]
 }
];
