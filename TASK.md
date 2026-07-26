# Gym Timing

John has recently joined the gym and his trainer has provided him with a schedule for **N** days. He needs to perform a workout for specific minutes each day given in an integer array **T**. However, his trainer has allowed him to skip a maximum of **K** consecutive days and take rest.

Your task is to help John find and return an integer value representing the minimum minutes he needs to work out in the gym considering he can take a maximum of K consecutive days off.

## Input Specification:

- **input1**: An integer value N, representing the number of days.
- **input2**: An integer value K, representing the number of consecutive days that can be skipped.
- **input3**: An integer array T, representing the minutes John needs to spend in the gym.

## Output Specification:

Return an integer value representing the minimum minutes he needs to work out in the gym considering he can take a maximum of K consecutive days off.

## Example 1:

**input1**: 7
**input2**: 2
**input3**: {10, 15, 8, 12, 18, 20, 25}

**Output**: 26

**Explanation:**
John has been provided the schedule for 7 days as follows {10, 15, 8, 12, 18, 20, 25} and he can skip maximum 2 consecutive days. There are multiple ways for John to follow this schedule:
- John goes to gym on the 3rd and 5th day, so he works out for a total of 26 minutes (8+18).
- John goes to gym on the 1st, 4th and 7th day, so he works out for a total of 47 minutes (10+12+25).
- John goes to gym on the 3rd and 6th day, so he works out for a total of 28 minutes (8+20).

There could be other ways as well. Since, the minimum minutes John needs to work out in the gym is 26 minutes. Therefore, **26** is returned as the output.

## Example 2:

**input1**: 5
**input2**: 1
**input3**: {10, 12, 14, 13, 9}

**Output**: 25

**Explanation:**
John has been provided the schedule for 5 days as follows {10, 12, 14, 13, 9} and he can skip maximum 1 consecutive days.
There are multiple ways for John to follow this schedule:
- John goes to gym on the 1st, 3rd and 5th day, so he works out for a total of 33 minutes (10+14+9).
- John goes to gym on the 2nd and 4th day, so he works out for a total of 25 minutes (12+13).

There could be other ways as well. Since, the minimum minutes John needs to work out in the gym is 25 minutes. Therefore, **25** is returned as the output.
