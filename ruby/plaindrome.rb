name="mome"

def find_palindrome(name)
    result=name.split("").reverse().join("")
    result == name
end

puts (find_palindrome(name))