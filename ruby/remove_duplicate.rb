arr = [1, 2, 3, 2, 4, 1, 2]

def duplicates(arr)
  result = []
  duplicate = []

  arr.each do |a|
    if result.include?(a)
      duplicate << a unless duplicate.include?(a)
    else
      result << a
    end
  end

  duplicate
end

p duplicates(arr)