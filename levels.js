const levelsData = [
		{
				"level": 1,
				"group": "Level_01",
				"title": "first_word",
				"subject": "Write a program that takes a string and displays its first word, followed by a newline.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] == ' ' || av[1][i] == '\\t')\n\t\t\ti++;\n\t\twhile (av[1][i] != '\\0' && av[1][i] != ' ' && av[1][i] != '\\t')\n\t\t{\n\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 2,
				"group": "Level_01",
				"title": "fizzbuzz",
				"subject": "Write a program that prints the numbers from 1 to 100, each separated by a newline.",
				"code": "#include <unistd.h>\n\nvoid\tft_write_number(int number)\n{\n\tif (number > 9)\n\t\tft_write_number(number / 10);\n\twrite(1, &\"0123456789\"[number % 10], 1);\n}\n\nint\tmain(void)\n{\n\tint\tnumber;\n\n\tnumber = 1;\n\twhile (number <= 100)\n\t{\n\t\tif (number % 3 == 0 && number % 5 == 0)\n\t\t\twrite(1, \"fizzbuzz\", 8);\n\t\telse if (number % 3 == 0)\n\t\t\twrite(1, \"fizz\", 4);\n\t\telse if (number % 5 == 0)\n\t\t\twrite(1, \"buzz\", 4);\n\t\telse\n\t\t\tft_write_number(number);\n\t\twrite(1, \"\\n\", 1);\n\t\tnumber++;\n\t}\n}"
		},
		{
				"level": 3,
				"group": "Level_01",
				"title": "ft_putstr",
				"subject": "Write a function that displays a string on the standard output.",
				"code": "#include <unistd.h>\n\nvoid\tft_putstr(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\twrite(1, &str[i], 1);\n\t\ti++;\n\t}\n}"
		},
		{
				"level": 4,
				"group": "Level_01",
				"title": "ft_strcpy",
				"subject": "Reproduce the behavior of the function strcpy (man strcpy).",
				"code": "#include <unistd.h>\n\nchar\t*ft_strcpy(char *s1, char *s2)\n{\n\tint i;\n\n\ti = 0;\n\twhile (s2[i] != '\\0')\n\t{\n\t\ts1[i] = s2[i];\n\t\ti++;\n\t}\n\ts1[i] = '\\0';\n\treturn (s1);\n}"
		},
		{
				"level": 5,
				"group": "Level_01",
				"title": "ft_strlen",
				"subject": "Write a function that returns the length of a string.",
				"code": "int\t\tft_strlen(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i])\n\t\ti++;\n\treturn (i);\n}"
		},
		{
				"level": 6,
				"group": "Level_01",
				"title": "ft_swap",
				"subject": "Write a function that swaps the contents of two integers the adresses of which are passed as parameters.",
				"code": "void\tft_swap(int *a, int *b)\n{\n\tint tmp;\n\n\ttmp = *a;\n\t*a = *b;\n\t*b = tmp;\n}"
		},
		{
				"level": 7,
				"group": "Level_01",
				"title": "repeat_alpha",
				"subject": "Write a program called repeat_alpha that takes a string and display it repeating each alphabetical character as many times as its alphabetical index, followed by a newline.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tint count;\n\n\ti = 0;\n\tcount = 1;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (av[1][i] >= 'A' && av[1][i] <= 'Z')\n\t\t\t\tcount = av[1][i] - 64;\n\t\t\telse if (av[1][i] >= 'a' && av[1][i] <= 'z')\n\t\t\t\tcount = av[1][i] - 96;\n\t\t\twhile (count)\n\t\t\t{\n\t\t\t\twrite(1, &av[1][i], 1);\n\t\t\t\tcount--;\n\t\t\t}\n\t\t\tcount = 1;\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 8,
				"group": "Level_01",
				"title": "rev_print",
				"subject": "Write a program that takes a string, and displays the string in reverse followed by a newline.",
				"code": "#include <unistd.h>\n\nvoid\tft_putstr(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\twrite(1, &str[i], 1);\n\t\ti++;\n\t}\n}\n\nint\t\tft_strlen(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t\ti++;\n\treturn (i);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint\ti;\n\tint\tlen;\n\tchar\ttmp;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\tlen = ft_strlen(av[1]);\n\t\tlen--;\n\t\twhile (i < len)\n\t\t{\n\t\t\ttmp = av[1][i];\n\t\t\tav[1][i] = av[1][len];\n\t\t\tav[1][len] = tmp;\n\t\t\ti++;\n\t\t\tlen--;\n\t\t}\n\t\tft_putstr(av[1]);\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 9,
				"group": "Level_01",
				"title": "rot_13",
				"subject": "Write a program that takes a string and displays it, replacing each of its letters by the letter 13 spaces ahead in alphabetical order.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (av[1][i] >= 'A' && av[1][i] <= 'M')\n\t\t\t\tav[1][i] += 13;\n\t\t\telse if (av[1][i] >= 'N' && av[1][i] <= 'Z')\n\t\t\t\tav[1][i] -= 13;\n\t\t\telse if (av[1][i] >= 'a' && av[1][i] <= 'm')\n\t\t\t\tav[1][i] += 13;\n\t\t\telse if (av[1][i] >= 'n' && av[1][i] <= 'z')\n\t\t\t\tav[1][i] -= 13;\n\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 10,
				"group": "Level_01",
				"title": "rotone",
				"subject": "Write a program that takes a string and displays it, replacing each of its letters by the next one in alphabetical order.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tchar tmp;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i])\n\t\t{\n\t\t\tif ((av[1][i] >= 'A' && av[1][i] <= 'Y') ||\n\t\t\t\t(av[1][i] >= 'a' && av[1][i] <= 'y'))\n\t\t\t{\n\t\t\t\ttmp = av[1][i] + 1;\n\t\t\t\twrite(1, &tmp, 1);\n\t\t\t}\n\t\t\telse if (av[1][i] == 'Z' || av[1][i] == 'z')\n\t\t\t\t(av[1][i] == 'Z') ? write(1, \"A\", 1) : write(1, \"a\", 1);\n\t\t\telse\n\t\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 11,
				"group": "Level_01",
				"title": "search_and_replace",
				"subject": "Write a program called search_and_replace that takes 3 arguments, the first arguments is a string in which to replace a letter (2nd argument) by another one (3rd argument).",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 4)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\t\n\t\t\tif (av[2][1] == '\\0' && av[3][1] == '\\0')\n\t\t\t{\n\t\t\t\tif (av[1][i] == av[2][0])\n\t\t\t\t\twrite(1, &av[3][0], 1);\n\t\t\t\telse\n\t\t\t\t\twrite(1, &av[1][i], 1);\n\t\t\t}\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 12,
				"group": "Level_01",
				"title": "ulstr",
				"subject": "Write a program that takes a string and reverses the case of all its letters. Other characters remain unchanged.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (av[1][i] >= 'A' && av[1][i] <= 'Z')\n\t\t\t\tav[1][i] += 32;\n\t\t\telse if (av[1][i] >= 'a' && av[1][i] <= 'z')\n\t\t\t\tav[1][i] -= 32;\n\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 13,
				"group": "Level_02",
				"title": "alpha_mirror",
				"subject": "Write a program called alpha_mirror that takes a string and displays this string after replacing each alphabetical character by the opposite alphabetical character, followed by a newline.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (av[1][i] >= 'A' && av[1][i] <= 'Z')\n\t\t\t\tav[1][i] = 'M' - (av[1][i] - 'N');\n\t\t\telse if (av[1][i] >= 'a' && av[1][i] <= 'z')\n\t\t\t\tav[1][i] = 'm' - (av[1][i] - 'n');\n\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 14,
				"group": "Level_02",
				"title": "camel_to_snake",
				"subject": "Write a program that takes a single string in lowerCamelCase format and converts it into a string in snake_case format.",
				"code": "#include <unistd.h>\n\nvoid\tcamel_to_snake(char *str)\n{\n\twhile (*str != '\\0')\n\t{\n\t\tif (*str >= 'A' && *str <= 'Z')\n\t\t{\n\t\t\twrite(1, \"_\", 1);\n\t\t\t*str = *str + ('a' - 'A');\n\t\t}\n\t\twrite(1, str, 1);\n\t\t++str;\n\t}\n}\n\nint\t\tmain(int argc, char **argv)\n{\n\tif (argc == 2)\n\t\tcamel_to_snake(argv[1]);\n\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 15,
				"group": "Level_02",
				"title": "do_op",
				"subject": "Write a program that takes three strings: - The first and the third one are representations of base-10 signed integers that fit in an int. - The second one is an arithmetic operator chosen from: + - * / %",
				"code": "#include <unistd.h>\n#include <stdlib.h>\n#include <stdio.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint a;\n\tint b;\n\tint result;\n\tchar op;\n\n\tresult = 0;\n\tif (ac == 4)\n\t{\n\t\ta = atoi(av[1]);\n\t\top = av[2][0];\n\t\tb = atoi(av[3]);\n\t\tif (op == '+')\n\t\t\tresult = a + b;\n\t\telse if (op == '-')\n\t\t\tresult = a - b;\n\t\telse if (op == '*')\n\t\t\tresult = a * b;\n\t\telse if (op == '/')\n\t\t\tresult = a / b;\n\t\telse if (op == '%')\n\t\t\tresult = a % b;\n\t\tprintf(\"%d\\n\", result);\n\t}\n\telse\n\t\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 16,
				"group": "Level_02",
				"title": "ft_atoi",
				"subject": "Write a function that converts the string argument str to an integer (type int) and returns it.",
				"code": "int\t\tft_atoi(const char *str)\n{\n\tint i;\n\tint n;\n\tint result;\n\n\ti = 0;\n\tn = 1;\n\tresult = 0;\n\twhile (str[i] <= 32)\n\t\ti++;\n\tif (str[i] == '-')\n\t{\n\t\tn = -1;\n\t\ti++;\n\t}\n\telse if (str[i] == '+')\n\t\ti++;\n\twhile (str[i] != '\\0' && str[i] >= '0' && str[i] <= '9')\n\t{\n\t\tresult *= 10;\n\t\tresult += str[i] - '0';\n\t\ti++;\n\t}\n\treturn (result * n);\n}"
		},
		{
				"level": 17,
				"group": "Level_02",
				"title": "ft_strcmp",
				"subject": "Reproduce the behavior of the function strcmp (man strcmp).",
				"code": "int\t\tft_strcmp(char *s1, char *s2)\n{\n\tint i;\n\n\ti = 0;\n\twhile (s1[i] != '\\0' && s2[i] != '\\0' && s1[i] == s2[i])\n\t\ti++;\n\treturn (s1[i] - s2[i]);\n}"
		},
		{
				"level": 18,
				"group": "Level_02",
				"title": "ft_strcspn",
				"subject": "Reproduce exactly the behavior of the function strcspn (man strcspn).",
				"code": "#include <stdlib.h>\n\nsize_t\tft_strcspn(const char *s, const char *reject)\n{\n\tsize_t i;\n\tsize_t i2;\n\n\ti = 0;\n\ti2 = 0;\n\twhile (s[i] != '\\0')\n\t{\n\t\ti2 = 0;\n\t\twhile (reject[i2] != '\\0')\n\t\t{\n\t\t\tif (s[i] == reject[i2])\n\t\t\t\treturn (i);\n\t\t\ti2++;\n\t\t}\n\t\ti++;\n\t}\n\ti = 0;\n\twhile (s[i] != '\\0')\n\t\ti++;\n\treturn (i);\n}"
		},
		{
				"level": 19,
				"group": "Level_02",
				"title": "ft_strdup",
				"subject": "Reproduce the behavior of the function strdup (man strdup).",
				"code": "#include <stdlib.h>\n\nint\t\tft_strlen(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t\ti++;\n\treturn (i);\n}\n\nchar\t*ft_strdup(char *src)\n{\n\tint\ti;\n\tint\tlen;\n\tchar\t*copy;\n\n\ti = 0;\n\tlen = ft_strlen(src);\n\tcopy = (char*)malloc(sizeof(char) * len + 1);\n\tif (copy == NULL)\n\t\treturn (NULL);\n\twhile (src[i] != '\\0')\n\t{\n\t\tcopy[i] = src[i];\n\t\ti++;\n\t}\n\tcopy[i] = '\\0';\n\treturn (copy);\n}"
		},
		{
				"level": 20,
				"group": "Level_02",
				"title": "ft_strpbrk",
				"subject": "Reproduce exactly the behavior of the function strpbrk (man strpbrk).",
				"code": "int\t\tfind_char(const char c, const char *str)\n{\n\twhile (*str)\n\t{\n\t\tif (*str == c)\n\t\t\treturn (1);\n\t\t++str;\n\t}\n\treturn (0);\n}\n\nchar\t*ft_strpbrk(const char *s1, const char *s2)\n{\n\twhile (*s1)\n\t{\n\t\tif (find_char(*s1, s2) == 1)\n\t\t\treturn ((char *)s1);\n\t\t++s1;\n\t}\n\treturn (0);\n}\n\n//--------------------------------------------------------------\n// #include <stdio.h>\n// #include <string.h>\n\n// int\t\tmain(void)\n// {\n// \tprintf(\"ft: %s; real: %s\\n\", \\\n// \t\tft_strpbrk(\"This is a string to search in\", \"qxd\"), \\\n// \t\tstrpbrk(\"This is a string to search in\", \"qxd\")\n// \t\t);\n\n// \tprintf(\"ft: %s; real: %s\\n\", \\\n// \t\tft_strpbrk(\"This is a string to search in\", \"sh\"), \\\n// \t\tstrpbrk(\"This is a string to search in\", \"sh\")\n// \t\t);\n// }"
		},
		{
				"level": 21,
				"group": "Level_02",
				"title": "ft_strrev",
				"subject": "Write a function that reverses (in-place) a string.",
				"code": "int\t\tft_strlen(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t\ti++;\n\treturn (i);\n}\n\nchar\t*ft_strrev(char *str)\n{\n\tint i;\n\tint len;\n\tchar tmp;\n\n\ti = 0;\n\tlen = ft_strlen(str) - 1;\n\twhile (len > i)\n\t{\n\t\ttmp = str[i];\n\t\tstr[i] = str[len];\n\t\tstr[len] = tmp;\n\t\ti++;\n\t\tlen--;\n\t}\n\treturn (str);\n}"
		},
		{
				"level": 22,
				"group": "Level_02",
				"title": "ft_strspn",
				"subject": "Reproduce exactly the behavior of the strspn function (man strspn).",
				"code": "#include <string.h>\n\nchar\t*ft_strchr(const char *s, int c)\n{\n\twhile (*s != '\\0')\n\t{\n\t\tif (*s == c)\n\t\t\treturn ((char *)s);\n\t\t++s;\n\t}\n\treturn (0);\n}\n\nsize_t\tft_strspn(const char *s, const char *accept)\n{\n\tsize_t i = 0;\n\n\twhile (s[i] != '\\0')\n\t{\n\t\tif (ft_strchr(accept, s[i]) == 0)\n\t\t\tbreak;\n\t\t++i;\n\t}\n\treturn (i);\n}\n\n//---------------------------------------------------------------\n// #include <stdio.h>\n// int\tmain(void)\n// {\n// \tchar haystack[] = \"This is a test string\";\n// \tchar accept[] = \"tgaThis\";\n\n// \tprintf(\"%zu\\n\", ft_strspn(haystack, accept));\n// }"
		},
		{
				"level": 23,
				"group": "Level_02",
				"title": "inter",
				"subject": "Write a program that takes two strings and displays, without doubles, the characters that appear in both strings, in the order they appear in the first one.",
				"code": "#include <unistd.h>\n\nint\t\tcheck_doubles(char *str, char c, int pos)\n{\n\tint i;\n\n\ti = 0;\n\twhile (i < pos)\n\t{\n\t\tif (str[i] == c)\n\t\t\treturn (0);\n\t\ti++;\n\t}\n\treturn (1);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tint i2;\n\n\ti = 0;\n\tif (ac == 3)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\ti2 = 0;\n\t\t\twhile (av[2][i2] != '\\0')\n\t\t\t{\n\t\t\t\tif (av[1][i] == av[2][i2])\n\t\t\t\t{\n\t\t\t\t\tif (check_doubles(av[1], av[1][i], i))\n\t\t\t\t\t{\n\t\t\t\t\t\twrite(1, &av[1][i], 1);\n\t\t\t\t\t\tbreak ;\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t\ti2++;\n\t\t\t}\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 24,
				"group": "Level_02",
				"title": "is_power_of_2",
				"subject": "Write a function that determines if a given number is a power of 2.",
				"code": "int\t\tis_power_of_2(unsigned int n)\n{\n\tunsigned long i;\n\n\ti = 1;\n\twhile (i < 0xffffffff)\n\t{\n\t\tif (i == n)\n\t\t\treturn (1);\n\t\ti *= 2;\n\t}\n\treturn (0);\n}"
		},
		{
				"level": 25,
				"group": "Level_02",
				"title": "last_word",
				"subject": "Write a program that takes a string and displays its last word followed by a \\n.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tchar *lw;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (av[1][i] <= 32 && av[1][i + 1] > 32)\n\t\t\t\tlw = &av[1][i + 1];\n\t\t\ti++;\n\t\t}\n\t\ti = 0;\n\t\twhile (lw && lw[i] > 32)\n\t\t{\n\t\t\twrite(1, &lw[i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 26,
				"group": "Level_02",
				"title": "max",
				"subject": "Write the following function: int max(int* tab, unsigned int len);",
				"code": "int\t\tmax(int* tab, unsigned int len)\n{\n\tint i;\n\tint tmp;\n\n\ti = 1;\n\twhile (i < len - 1)\n\t{\n\t\tif (tab[i] < tab[i + 1])\n\t\t{\n\t\t\ttmp = tab[i];\n\t\t\ttab[i] = tab[i + 1];\n\t\t\ttab[i + 1] = tmp;\n\t\t\ti = -1;\n\t\t}\n\t\ti++;\n\t}\n\treturn (tab[0]);\n}"
		},
		{
				"level": 27,
				"group": "Level_02",
				"title": "print_bits",
				"subject": "Write a function that takes a byte, and prints it in binary WITHOUT A NEWLINE AT THE END.",
				"code": "#include <unistd.h>\n\nvoid\tprint_bits(unsigned char octet)\n{\n\tint i;\n\n\ti = 128;\n\twhile (i > 0)\n\t{\n\t\tif (octet >= i)\n\t\t{\n\t\t\twrite(1, \"1\", 1);\n\t\t\toctet %= i;\n\t\t\ti /= 2; \n\t\t}\n\t\telse\n\t\t{\n\t\t\twrite(1, \"0\", 1);\n\t\t\ti /= 2;\n\t\t}\n\t}\n}"
		},
		{
				"level": 28,
				"group": "Level_02",
				"title": "reverse_bits",
				"subject": "Write a function that takes a byte, reverses it, bit by bit (like the example) and returns the result.",
				"code": "unsigned char\treverse_bits(unsigned char octet)\n{\n\tint i;\n\tunsigned char result;\n\n\ti = 8;\n\tresult = 0;\n\twhile (i > 0)\n\t{\n\t\tresult = result * 2 + (octet % 2);\n\t\toctet /= 2;\n\t\ti--;\n\t}\n\treturn (result);\n}"
		},
		{
				"level": 29,
				"group": "Level_02",
				"title": "snake_to_camel",
				"subject": "Write a program that takes a single string in snake_case format and converts it into a string in lowerCamelCase format.",
				"code": "#include <unistd.h>\n\nvoid\tsnake_to_camel(char *str)\n{\n\twhile (*str != '\\0')\n\t{\n\t\tif (*str == '_')\n\t\t{\n\t\t\t++str;\n\t\t\t*str = *str - ('a' - 'A');\n\t\t}\n\t\twrite(1, str, 1);\n\t\t++str;\n\t}\n}\n\nint\tmain(int argc, char **argv)\n{\n\tif (argc == 2)\n\t\tsnake_to_camel(argv[1]);\n\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 30,
				"group": "Level_02",
				"title": "swap_bits",
				"subject": "Write a function that takes a byte, swaps its halves (like the example) and returns the result.",
				"code": "unsigned char\tswap_bits(unsigned char octet)\n{\n\treturn ((octet >> 4) | (octet << 4));\n}"
		},
		{
				"level": 31,
				"group": "Level_02",
				"title": "union",
				"subject": "Write a program that takes two strings and displays, without doubles, the characters that appear in either one of the strings.",
				"code": "#include <unistd.h>\n\nint\t\tcheck_doubles2(char *str, char c)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\tif (str[i] == c)\n\t\t\treturn (0);\n\t\ti++;\n\t}\n\treturn (1);\n}\n\nint\t\tcheck_doubles1(char *str, char c, int pos)\n{\n\tint i;\n\n\ti = 0;\n\twhile (i < pos)\n\t{\n\t\tif (str[i] == c)\n\t\t\treturn (0);\n\t\ti++;\n\t}\n\treturn (1);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 3)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (check_doubles1(av[1], av[1][i], i))\n\t\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t\ti = 0;\n\t\twhile (av[2][i] != '\\0')\n\t\t{\n\t\t\tif (check_doubles2(av[1], av[2][i]))\n\t\t\t{\n\t\t\t\tif (check_doubles1(av[2], av[2][i], i))\n\t\t\t\t\twrite(1, &av[2][i], 1);\n\t\t\t}\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 32,
				"group": "Level_02",
				"title": "wdmatch",
				"subject": "Write a program that takes two strings and checks whether it's possible to write the first string with characters from the second string, while respecting the order in which these characters appear in the second string.",
				"code": "#include <unistd.h>\n\nvoid\tft_putstr(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\twrite(1, &str[i], 1);\n\t\ti++;\n\t}\n}\n\nint\t\tft_strlen(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t\ti++;\n\treturn (i);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tint i2;\n\tint wdlen;\n\n\ti = 0;\n\ti2 = 0;\n\twdlen = 0;\n\tif (ac == 3)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\twhile (av[2][i2] != '\\0')\n\t\t\t{\n\t\t\t\tif (av[1][i] == av[2][i2])\n\t\t\t\t{\n\t\t\t\t\twdlen++;\n\t\t\t\t\tbreak ;\n\t\t\t\t}\n\t\t\t\ti2++;\n\t\t\t}\n\t\t\ti++;\n\t\t}\n\t\tif (wdlen == ft_strlen(av[1]))\n\t\t\tft_putstr(av[1]);\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 33,
				"group": "Level_03",
				"title": "add_prime_sum",
				"subject": "Write a program that takes a positive integer as argument and displays the sum of all prime numbers inferior or equal to it followed by a newline.",
				"code": "#include <unistd.h>\n\nvoid\tft_putchar(char c)\n{\n\twrite(1, &c, 1);\n}\n\nvoid\tft_putnbr(int nb)\n{\n\tif (nb > 9)\n\t{\n\t\tft_putnbr(nb / 10);\n\t\tft_putnbr(nb % 10);\n\t}\n\telse\n\t\tft_putchar(nb + '0');\n}\n\nint\t\tft_atoi(char *str)\n{\n\tint i;\n\tint result;\n\n\ti = 0;\n\tresult = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\tresult *= 10;\n\t\tresult += str[i] - '0';\n\t\ti++;\n\t}\n\treturn (result);\n}\n\nint\t\tft_is_prime(int nb)\n{\n\tint i;\n\n\ti = 2;\n\twhile (i < nb)\n\t{\n\t\tif (nb % i == 0)\n\t\t\treturn (0);\n\t\ti++;\n\t}\n\treturn (1);\n\n}\n\nint\t\tft_add_prime_sum(int nb)\n{\n\tint i;\n\tint prime_sum;\n\n\ti = 2;\n\tprime_sum = 0;\n\tif (nb <= 0)\n\t\treturn (0);\n\twhile (i <= nb)\n\t{\n\t\tif (ft_is_prime(i))\n\t\t\tprime_sum += i;\n\t\ti++;\n\t}\n\treturn (prime_sum);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tif (ac == 2)\n\t\tft_putnbr(ft_add_prime_sum(ft_atoi(av[1])));\n\telse\n\t\twrite(1, \"0\", 1);\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 34,
				"group": "Level_03",
				"title": "epur_str",
				"subject": "Write a program that takes a string, and displays this string with exactly one space between words, with no spaces or tabs either at the beginning or the end, followed by a \\n.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] == ' ' || av[1][i] == '\\t')\n\t\t\ti++;\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (av[1][i] == ' ' || av[1][i] == '\\t')\n\t\t\t{\n\t\t\t\tif (av[1][i + 1] > 32 && av[1][i + 1] != '\\0')\n\t\t\t\t\twrite(1, \" \", 1);\n\t\t\t}\n\t\t\telse if (av[1][i] != ' ' && av[1][i] != '\\t')\n\t\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 35,
				"group": "Level_03",
				"title": "expand_str",
				"subject": "Write a program that takes a string and displays it with exactly three spaces between each word, with no spaces or tabs either at the beginning or the end, followed by a newline.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twhile (av[1][i] == ' ' || av[1][i] == '\\t')\n\t\t\ti++;\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\tif (av[1][i] == ' ' || av[1][i] == '\\t')\n\t\t\t{\n\t\t\t\tif (av[1][i + 1] > 32 && av[1][i + 1] != '\\0')\n\t\t\t\t\twrite(1, \"   \", 3);\n\t\t\t}\n\t\t\telse if (av[1][i] != ' ' && av[1][i] != '\\t')\n\t\t\t\twrite(1, &av[1][i], 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 36,
				"group": "Level_03",
				"title": "ft_atoi_base",
				"subject": "Write a function that converts the string argument str (base N <= 16) to an integer (base 10) and returns it.",
				"code": "int\t\tft_atoi_base(const char *str, int str_base)\n{\n\tint i;\n\tint n;\n\tint len;\n\tint result;\n\n\ti = 0;\n\tn = 1;\n\tresult = 0;\n\tif (str[i] == '-')\n\t{\n\t\tn = -1;\n\t\ti++;\n\t}\n\twhile (str[i] != '\\0')\n\t{\n\t\tresult *= str_base;\n\t\tif (str[i] >= '0' && str[i] <= '9')\n\t\t\tresult += str[i] - 48;\n\t\telse if (str[i] >= 'A' && str[i] <= 'Z')\n\t\t\tresult += str[i] - 55;\n\t\telse if (str[i] >= 'a' && str[i] <= 'z')\n\t\t\tresult += str[i] - 87;\n\t\ti++;\n\t}\n\treturn (result * n);\n}"
		},
		{
				"level": 37,
				"group": "Level_03",
				"title": "ft_list_size",
				"subject": "Write a function that returns the number of elements in the linked list that's passed to it.",
				"code": "int\t\tft_list_size(t_list *begin_list)\n{\n\tt_list *list;\n\tint i;\n\n\tlist = begin_list;\n\ti = 0;\n\twhile (list)\n\t{\n\t\tlist = list->next;\n\t\ti++;\n\t}\n\treturn (i);\n}"
		},
		{
				"level": 38,
				"group": "Level_03",
				"title": "ft_range",
				"subject": "Write the following function: int *ft_range(int start, int end);",
				"code": "#include <stdlib.h>\n\nint\t\tft_abs(int x)\n{\n\tif (x < 0)\n\t\treturn (-x);\n\treturn (x);\n}\n\nint\t\t*ft_range(int start, int end)\n{\n\tint i;\n\tint *tab;\n\n\ti = 0;\n\ttab = (int*)malloc(sizeof(int) * ft_abs(start - end) + 1);\n\twhile (start < end)\n\t{\n\t\ttab[i] = start;\n\t\tstart++;\n\t\ti++;\n\t}\n\ttab[i] = start;\n\twhile (start > end)\n\t{\n\t\ttab[i] = start;\n\t\tstart--;\n\t\ti++;\n\t}\n\ttab[i] = start;\n\treturn (tab);\n}"
		},
		{
				"level": 39,
				"group": "Level_03",
				"title": "ft_rrange",
				"subject": "Write the following function: int *ft_rrange(int start, int end);",
				"code": "#include <stdlib.h>\n\nint\t\tft_abs(int x)\n{\n\tif (x < 0)\n\t\treturn (-x);\n\treturn (x);\n}\n\nint\t\t*ft_rrange(int start, int end)\n{\n\tint i;\n\tint *tab;\n\n\ti = 0;\n\ttab = (int*)malloc(sizeof(int) * ft_abs(end - start) + 1);\n\twhile (end > start)\n\t{\n\t\ttab[i] = end;\n\t\tend--;\n\t\ti++;\n\t}\n\ttab[i] = end;\n\twhile (end < start)\n\t{\n\t\ttab[i] = end;\n\t\tend++;\n\t\ti++;\n\t}\n\ttab[i] = end;\n\treturn (tab);\n}"
		},
		{
				"level": 40,
				"group": "Level_03",
				"title": "hidenp",
				"subject": "Write a program named hidenp that takes two strings and displays 1 followed by a newline if the first string is hidden in the second one, otherwise displays 0 followed by a newline.",
				"code": "#include <unistd.h>\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tint i2;\n\tint count;\n\n\ti = 0;\n\ti2 = 0;\n\tcount = 0;\n\tif (ac == 3)\n\t{\n\t\twhile (av[1][i] != '\\0')\n\t\t{\n\t\t\twhile (av[2][i2] != '\\0')\n\t\t\t{\n\t\t\t\tif (av[1][i] == av[2][i2])\n\t\t\t\t{\n\t\t\t\t\tcount++;\n\t\t\t\t\tbreak ;\n\t\t\t\t}\n\t\t\t\ti2++;\n\t\t\t}\n\t\t\ti++;\n\t\t}\n\t\tif (av[1][count] == '\\0')\n\t\t\twrite(1, \"1\", 1);\n\t\telse\n\t\t\twrite(1, \"0\", 1);\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 41,
				"group": "Level_03",
				"title": "lcm",
				"subject": "Write a function who takes two unsigned int as parameters and returns the computed LCM of those parameters.",
				"code": "unsigned int\tlcm(unsigned int a, unsigned int b)\n{\n\tif (a == 0 || b == 0)\n\t\treturn (0);\n\n\tunsigned int n;\n\tif (a > b)\n\t\tn = a;\n\telse\n\t\tn = b;\n\n\twhile (1)\n\t{\n\t\tif (n % a == 0 && n % b == 0)\n\t\t\treturn (n);\n\t\t++n;\n\t}\n}\n\n//--------------------------------------------------------------\n// #include <stdio.h>\n\n// int main(void)\n// {\n// \tprintf(\"%u\\n\", lcm(0, 5));\n// }"
		},
		{
				"level": 42,
				"group": "Level_03",
				"title": "paramsum",
				"subject": "Write a program that displays the number of arguments passed to it, followed by a newline.",
				"code": "#include <unistd.h>\n\nvoid\tft_putchar(char c)\n{\n\twrite(1, &c, 1);\n}\n\nvoid\tft_putnbr(int nb)\n{\n\tif (nb > 9)\n\t{\n\t\tft_putnbr(nb / 10);\n\t\tft_putnbr(nb % 10);\n\t}\n\telse\n\t\tft_putchar(nb + '0');\n}\n\nint\t\tmain(int ac, char **av)\n{\n\t(void)av;\n\tac--;\n\tft_putnbr(ac);\n\tft_putchar('\\n');\n\treturn (0);\n}"
		},
		{
				"level": 43,
				"group": "Level_03",
				"title": "pgcd",
				"subject": "Write a program that takes two strings representing two strictly positive integers that fit in an int.",
				"code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid\tpgcd(int a, int b)\n{\n\tint i;\n\tint gcd;\n\n\ti = 1;\n\tgcd = 0;\n\twhile (i < a && i < b)\n\t{\n\t\tif (a % i == 0 && b % i == 0)\n\t\t\tgcd = i;\n\t\ti++;\n\t}\n\tprintf(\"%d\", gcd);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tif (ac == 3)\n\t\tpgcd(atoi(av[1]), atoi(av[2]));\n\tprintf(\"\\n\");\n\treturn (0);\n}"
		},
		{
				"level": 44,
				"group": "Level_03",
				"title": "print_hex",
				"subject": "Write a program that takes a positive (or zero) number expressed in base 10, and displays it in base 16 (lowercase letters) followed by a newline.",
				"code": "#include <unistd.h>\n\nvoid\tft_putchar(char c)\n{\n\twrite(1, &c, 1);\n}\n\nint\t\tft_atoi(char *str)\n{\n\tint i;\n\tint result;\n\n\ti = 0;\n\tresult = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\tresult = result * 10 + str[i] - '0';\n\t\ti++;\n\t}\n\treturn (result);\n}\n\nvoid\tprint_hex(int nb)\n{\n\tif (nb >= 16)\n\t{\n\t\tprint_hex(nb / 16);\n\t\tprint_hex(nb % 16);\n\t}\n\tif (nb < 10)\n\t\tft_putchar(nb + 48);\n\telse if (nb < 16)\n\t\tft_putchar(nb + 87);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tif (ac == 2)\n\t\tprint_hex(ft_atoi(av[1]));\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 45,
				"group": "Level_03",
				"title": "rstr_capitalizer",
				"subject": "Write a program that takes one or more strings and, for each argument, puts the last character of each word (if it's a letter) in uppercase and the rest in lowercase, then displays the result followed by a \\n.",
				"code": "#include <unistd.h>\n\nint\t\tft_to_lower(char c, char d)\n{\n\tif (c >= 'A' && c <= 'Z')\n\t{\n\t\tif (d != ' ' && d != '\\t' && d != '\\0')\n\t\t\treturn (1);\n\t}\n\treturn (0);\n}\n\nint\t\tft_to_upper(char c, char d)\n{\n\tif (c >= 'a' && c <= 'z')\n\t{\n\t\tif (d == ' ' || d == '\\t' || d == '\\0')\n\t\t\treturn (1);\n\t}\n\treturn (0);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tint i2;\n\n\ti = 0;\n\tif (ac > 1)\n\t{\n\t\twhile (i < ac)\n\t\t{\n\t\t\ti++;\n\t\t\ti2 = 0;\n\t\t\twhile (av[i][i2] != '\\0')\n\t\t\t{\n\t\t\t\tif (ft_to_upper(av[i][i2], av[i][i2 + 1]))\n\t\t\t\t\tav[i][i2] -= 32;\n\t\t\t\telse if (ft_to_lower(av[i][i2], av[i][i2 + 1]))\n\t\t\t\t\tav[i][i2] += 32;\n\t\t\t\twrite(1, &av[i][i2], 1);\n\t\t\t\ti2++;\n\t\t\t}\n\t\t\twrite(1, \"\\n\", 1);\n\t\t}\n\t}\n\telse\n\t\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 46,
				"group": "Level_03",
				"title": "str_capitalizer",
				"subject": "Write a program that takes one or several strings and, for each argument, capitalizes the first character of each word (If it's a letter, obviously), puts the rest in lowercase, and displays the result on the standard output, followed by a \\n.",
				"code": "#include <unistd.h>\n\nint\t\tft_to_lower(char c, char d, int i)\n{\n\tif (c != ' ' && c != '\\t' && i != -1)\n\t{\n\t\tif (d >= 'A' && d <= 'Z')\n\t\t\treturn (1);\n\t}\n\treturn (0);\n}\n\nint\t\tft_to_upper(char c, char d)\n{\n\tif (c == ' ' || c == '\\t')\n\t{\n\t\tif (d >= 'a' && d <= 'z')\n\t\t\treturn (1);\n\t}\n\treturn (0);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tint i2;\n\n\ti = 0;\n\tif (ac > 1)\n\t{\n\t\twhile (i < ac)\n\t\t{\n\t\t\ti++;\n\t\t\ti2 = 0;\n\t\t\twhile (av[i][i2] != '\\0')\n\t\t\t{\n\t\t\t\tif (av[i][0] >= 'a' && av[i][0] <= 'z')\n\t\t\t\t\tav[i][0] -= 32;\n\t\t\t\telse if (ft_to_lower(av[i][i2 - 1], av[i][i2], i2 - 1))\n\t\t\t\t\tav[i][i2] += 32;\n\t\t\t\telse if (ft_to_upper(av[i][i2 - 1], av[i][i2]))\n\t\t\t\t\tav[i][i2] -= 32;\n\t\t\t\twrite(1, &av[i][i2], 1);\n\t\t\t\ti2++;\n\t\t\t}\n\t\t\twrite(1, \"\\n\", 1);\n\t\t}\n\t}\n\telse\n\t\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 47,
				"group": "Level_03",
				"title": "tab_mult",
				"subject": "Write a program that displays a number's multiplication table.",
				"code": "#include <unistd.h>\n\nvoid\tft_putchar(char c)\n{\n\twrite(1, &c, 1);\n}\n\nvoid\tft_putnbr(int nb)\n{\n\tif (nb > 9)\n\t{\n\t\tft_putnbr(nb / 10);\n\t\tft_putnbr(nb % 10);\n\t}\n\telse\n\t\tft_putchar(nb + 48);\n}\n\nint\t\tft_atoi(char *str)\n{\n\tint i;\n\tint result;\n\n\ti = 0;\n\tresult = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\tresult *= 10;\n\t\tresult += str[i] - 48;\n\t\ti++;\n\t}\n\treturn (result);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tint nb;\n\n\ti = 1;\n\tif (ac == 2)\n\t{\n\t\tnb = ft_atoi(av[1]);\n\t\twhile (i <= 9)\n\t\t{\n\t\t\tft_putnbr(i);\n\t\t\twrite(1, \" x \", 3);\n\t\t\tft_putnbr(nb);\n\t\t\twrite(1, \" = \", 3);\n\t\t\tft_putnbr(nb * i);\n\t\t\tif (i < 9)\n\t\t\t\twrite(1, \"\\n\", 1);\n\t\t\ti++;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 48,
				"group": "Level_04",
				"title": "flood_fill",
				"subject": "Write a function that takes a char ** as a 2-dimensional array of char, a t_point as the dimensions of this array and a t_point as the starting point.",
				"code": "typedef struct\ts_point\n{\n\tint\t\t\tx;\n\tint\t\t\ty;\n}\t\t\t\tt_point;\n\nvoid\tfill(char **tab, t_point size, t_point cur, char to_fill)\n{\n\tif (cur.y < 0 || cur.y >= size.y || cur.x < 0 || cur.x >= size.x\n\t\t|| tab[cur.y][cur.x] != to_fill)\n\t\treturn;\n\n\ttab[cur.y][cur.x] = 'F';\n\tfill(tab, size, (t_point){cur.x - 1, cur.y}, to_fill);\n\tfill(tab, size, (t_point){cur.x + 1, cur.y}, to_fill);\n\tfill(tab, size, (t_point){cur.x, cur.y - 1}, to_fill);\n\tfill(tab, size, (t_point){cur.x, cur.y + 1}, to_fill);\n}\n\nvoid\tflood_fill(char **tab, t_point size, t_point begin)\n{\n\tfill(tab, size, begin, tab[begin.y][begin.x]);\n}"
		},
		{
				"level": 49,
				"group": "Level_04",
				"title": "fprime",
				"subject": "Write a program that takes a positive int and displays its prime factors on the standard output, followed by a newline.",
				"code": "#include <stdio.h>\n#include <stdlib.h>\n\nvoid\tfprime(int nb)\n{\n\tint i;\n\n\ti = 2;\n\tif (nb == 1)\n\t{\n\t\tprintf(\"1\");\n\t\treturn ;\n\t}\n\twhile (nb >= i)\n\t{\n\t\tif (nb % i == 0)\n\t\t{\n\t\t\tprintf(\"%d\", i);\n\t\t\tif (nb != i)\n\t\t\t\tprintf(\"*\");\n\t\t\tnb /= i;\n\t\t\ti--;\n\t\t}\n\t\ti++;\n\t}\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tif (ac == 2)\n\t\tfprime(atoi(av[1]));\n\tprintf(\"\\n\");\n\treturn (0);\n}"
		},
		{
				"level": 50,
				"group": "Level_04",
				"title": "ft_itoa",
				"subject": "Write a function that takes an int and converts it to a null-terminated string. The function returns the result in a char array that you must allocate.",
				"code": "#include <stdlib.h>\n\nint\t\tnbr_len(int nbr)\n{\n\tint i;\n\n\ti = 1;\n\tif (nbr < 0)\n\t{\n\t\ti++;\n\t\tnbr *= -1;\n\t}\n\twhile (nbr > 9)\n\t{\n\t\tnbr /= 10;\n\t\ti++;\n\t}\n\treturn (i);\n}\n\nint\t\tft_div(int len)\n{\n\tint i;\n\n\ti = 1;\n\tif (len == 1)\n\t\treturn (1);\n\twhile (len > 1)\n\t{\n\t\ti *= 10;\n\t\tlen--;\n\t}\n\treturn (i);\n}\n\nchar\t*ft_itoa(int nbr)\n{\n\tint i;\n\tint len;\n\tint len2;\n\tchar *result;\n\n\ti = 0;\n\tlen = nbr_len(nbr);\n\tlen2 = len;\n\tif ((result = (char*)malloc(sizeof(char) * (len + 1))) == NULL)\n\t\treturn (NULL);\n\tif (nbr == -2147483648)\n\t\treturn (\"-2147483648\\0\");\n\tif (nbr < 0)\n\t{\n\t\tnbr *= -1;\n\t\tresult[0] = '-';\n\t\ti++;\n\t\tlen--;\n\t}\n\twhile (i < len2)\n\t{\n\t\tresult[i] = ((nbr / ft_div(len)) % 10) + 48;\n\t\tlen--;\n\t\ti++;\n\t}\n\tresult[i] = '\\0';\n\treturn (result);\n}"
		},
		{
				"level": 51,
				"group": "Level_04",
				"title": "ft_list_foreach",
				"subject": "Write a function that takes a list and a function pointer, and applies this function to each element of the list.",
				"code": "#include \"ft_list.h\"\n\nvoid\tft_list_foreach(t_list *begin_list, void (*f)(void *))\n{\n\tt_list *list_ptr;\n\n\tlist_ptr = begin_list;\n\twhile (list_ptr)\n\t{\n\t\t(*f)(list_ptr->data);\n\t\tlist_ptr = list_ptr->next;\n\t}\n}"
		},
		{
				"level": 52,
				"group": "Level_04",
				"title": "ft_list_remove_if",
				"subject": "Write a function called ft_list_remove_if that removes from the passed list any element the data of which is \"equal\" to the reference data.",
				"code": "#include <stdlib.h>\n#include \"ft_list.h\"\n\nvoid ft_list_remove_if(t_list **begin_list, void *data_ref, int (*cmp)())\n{\n\tif (begin_list == NULL || *begin_list == NULL)\n\t\treturn;\n\n\tt_list *cur = *begin_list;\n\n\tif (cmp(cur->data, data_ref) == 0)\n\t{\n\t\t*begin_list = cur->next;\n\t\tfree(cur);\n\t\tft_list_remove_if(begin_list, data_ref, cmp);\n\t}\n\tcur = *begin_list;\n\tft_list_remove_if(&cur->next, data_ref, cmp);\n}\n\n//---------------------------------------------------------------------\n// #include <stdio.h>\n// #include <string.h>\n\n// void\tprint_list(t_list **begin_list)\n// {\n// \tt_list *cur = *begin_list;\n// \twhile (cur != 0)\n// \t{\n// \t\tprintf(\"%s\\n\", cur->data);\n// \t\tcur = cur->next;\n// \t}\n// }\n\n// int\t\tmain(void)\n// {\n// \tchar straa[] = \"String aa\";\n// \tt_list *aa = malloc(sizeof(t_list));\n// \taa->next = 0;\n// \taa->data = straa;\n\n// \tchar strbb[] = \"String bb\";\n// \tt_list *bb = malloc(sizeof(t_list));\n// \tbb->next = 0;\n// \tbb->data = strbb;\n\n// \tchar strcc[] = \"String cc\";\n// \tt_list *cc = malloc(sizeof(t_list));\n// \tcc->next = 0;\n// \tcc->data = strcc;\n\n// \tchar strdd[] = \"String dd\";\n// \tt_list *dd = malloc(sizeof(t_list));\n// \tdd->next = 0;\n// \tdd->data = strdd;\n\n// \taa->next = bb;\n// \tbb->next = cc;\n// \tcc->next = dd;\n\n// \tt_list **begin_list = &aa;\n\n// \tprint_list(begin_list);\n// \tprintf(\"----------\\n\");\n// \tft_list_remove_if(begin_list, straa, strcmp);\n// \tprint_list(begin_list);\n// }"
		},
		{
				"level": 53,
				"group": "Level_04",
				"title": "ft_split",
				"subject": "Write a function that takes a string, splits it into words, and returns them as a NULL-terminated array of strings.",
				"code": "#include <stdlib.h>\n# define WD_NUM 1000\n# define WD_LEN 1000\n\nchar\t**ft_split(char *str)\n{\n\tint i;\n\tint i2;\n\tint i3;\n\tchar **tab;\n\n\ti = 0;\n\ti2 = 0;\n\ttab = (char**)malloc(sizeof(**tab) * WD_NUM);\n\twhile (str[i] == ' ' || str[i] == '\\t' || str[i] == '\\n')\n\t\ti++;\n\twhile (str[i] != '\\0')\n\t{\n\t\tif (str[i] > 32)\n\t\t{\n\t\t\ti3 = 0;\n\t\t\ttab[i2] = (char*)malloc(sizeof(char) * WD_LEN);\n\t\t\twhile (str[i] > 32)\n\t\t\t{\n\t\t\t\ttab[i2][i3] = str[i];\n\t\t\t\ti++;\n\t\t\t\ti3++;\n\t\t\t}\n\t\t\ttab[i2][i3] = '\\0';\n\t\t\ti2++;\n\t\t}\n\t\telse\n\t\t\ti++;\n\t}\n\ttab[i2] = 0;\n\treturn (tab);\n}"
		},
		{
				"level": 54,
				"group": "Level_04",
				"title": "rev_wstr",
				"subject": "Write a program that takes a string as a parameter, and prints its words in reverse order.",
				"code": "#include <unistd.h>\n#include <stdlib.h>\n\nvoid\tft_putstr(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\twrite(1, &str[i], 1);\n\t\ti++;\n\t}\n}\n\nchar\t**ft_split(char *str)\n{\n\tint i;\n\tint i2;\n\tint i3;\n\tchar **tab;\n\n\ti = 0;\n\ti2 = 0;\n\ttab = (char**)malloc(sizeof(char) * 100);\n\twhile (str[i] != '\\0')\n\t{\n\t\tif (str[i] > 32)\n\t\t{\n\t\t\ti3 = 0;\n\t\t\ttab[i2] = (char*)malloc(sizeof(char) * 100);\n\t\t\twhile (str[i] > 32)\n\t\t\t{\n\t\t\t\ttab[i2][i3] = str[i];\n\t\t\t\ti++;\n\t\t\t\ti3++;\n\t\t\t}\n\t\t\ttab[i2][i3] = '\\0';\n\t\t\ti2++;\n\t\t}\n\t\telse\n\t\t\ti++;\n\t}\n\ttab[i2] = 0;\n\treturn (tab);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tchar **words;\n\n\ti = 0;\n\tif (ac == 2)\n\t{\n\t\twords = ft_split(av[1]);\n\t\twhile (words[i] != 0)\n\t\t\ti++;\n\t\ti--;\n\t\twhile (i >= 0)\n\t\t{\n\t\t\tft_putstr(words[i]);\n\t\t\tif (i > 0)\n\t\t\t\twrite(1, \" \", 1);\n\t\t\ti--;\n\t\t}\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 55,
				"group": "Level_04",
				"title": "rostring",
				"subject": "Write a program that takes a string and displays this string after rotating it one word to the left.",
				"code": "#include <unistd.h>\n#include <stdlib.h>\n\nvoid\tft_putstr(char *str)\n{\n\tint i;\n\n\ti = 0;\n\twhile (str[i] != '\\0')\n\t{\n\t\twrite(1, &str[i], 1);\n\t\ti++;\n\t}\n}\n\nchar\t**ft_split(char *str)\n{\n\tint i;\n\tint i2;\n\tint i3;\n\tchar **tab;\n\n\ti = 0;\n\ti2 = 0;\n\ttab = (char**)malloc(sizeof(char) * 100);\n\twhile (str[i] == ' ' || str[i] == '\\t')\n\t\ti++;\n\twhile (str[i] != '\\0')\n\t{\n\t\tif (str[i] != ' ' && str[i] != '\\t')\n\t\t{\n\t\t\ti3 = 0;\n\t\t\ttab[i2] = (char*)malloc(sizeof(char) * 100);\n\t\t\twhile (str[i] != ' ' && str[i] != '\\t' && str[i])\n\t\t\t{\n\t\t\t\ttab[i2][i3] = str[i];\n\t\t\t\ti++;\n\t\t\t\ti3++;\n\t\t\t}\n\t\t\ttab[i2][i3] = '\\0';\n\t\t\ti2++;\n\t\t}\n\t\telse\n\t\t\ti++;\n\t}\n\ttab[i2] = 0;\n\treturn (tab);\n}\n\nint\t\tmain(int ac, char **av)\n{\n\tint i;\n\tchar **tab;\n\n\ti = 1;\n\tif (ac > 1)\n\t{\n\t\ttab = ft_split(av[1]);\n\t\twhile (tab[i])\n\t\t{\n\t\t\tft_putstr(tab[i]);\n\t\t\twrite(1, \" \", 1);\n\t\t\ti++;\n\t\t}\n\t\tft_putstr(tab[0]);\n\t}\n\twrite(1, \"\\n\", 1);\n\treturn (0);\n}"
		},
		{
				"level": 56,
				"group": "Level_04",
				"title": "sort_int_tab",
				"subject": "Write the following function: void sort_int_tab(int *tab, unsigned int size);",
				"code": "void\tsort_int_tab(int *tab, unsigned int size)\n{\n\tunsigned int i;\n\tint tmp;\n\n\ti = 0;\n\twhile (i < size)\n\t{\n\t\tif (tab[i] > tab[i + 1])\n\t\t{\n\t\t\ttmp = tab[i];\n\t\t\ttab[i] = tab[i + 1];\n\t\t\ttab[i + 1] = tmp;\n\t\t\ti = -1;\n\t\t}\n\t\ti++;\n\t}\n}"
		},
		{
				"level": 57,
				"group": "Level_04",
				"title": "sort_list",
				"subject": "Write the following functions: t_list *sort_list(t_list* lst, int (*cmp)(int, int));",
				"code": "#include \"list.h\"\n\nt_list\t*sort_list(t_list* lst, int (*cmp)(int, int))\n{\n\tint swap;\n\tt_list *tmp;\n\n\ttmp = lst;\n\twhile (lst->next != 0)\n\t{\n\t\tif (((*cmp)(lst->data, lst->next->data)) == 0)\n\t\t{\n\t\t\tswap = lst->data;\n\t\t\tlst->data = lst->next->data;\n\t\t\tlst->next->data = swap;\n\t\t\tlst = tmp;\n\t\t}\n\t\telse\n\t\t\tlst = lst->next;\n\t}\n\tlst = tmp;\n\treturn (lst);\n}"
		}
];
