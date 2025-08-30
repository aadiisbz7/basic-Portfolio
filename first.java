import java.util.Arrays;

public class first {
    /*public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println("Current value of i: " + i);
        }
    }*/
    
    public boolean reorderedPowerOf2(int n) {
        String target = sortedString(n);
        for (int i = 0; i <31;i++) {
            if(sortedString(1 << i).equals(target)) return true;
        }
        return false;
    }

    private String sortedString(int x) {
        char[] arr= String.valueOf(x).toCharArray();
        Arrays.sort(arr);
        return new String(arr);
    }
}

