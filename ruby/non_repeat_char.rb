def find_non_repeat(str)
  count = Hash.new(0)

  str.each_char do |char|
    count[char] += 1
  end

  str.each_char do |char|
    return char if count[char] == 1
  end

  nil
end

puts find_non_repeat("abcabdcbb")  # => "d"