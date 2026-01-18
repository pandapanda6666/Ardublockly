void motor_c (int motor_n,int direction_m,int speed_m ) {
  /* motor_n：代表驅動的馬達編號(1 為 M1；2 為 M2)*/
  /* direction_m：代表馬達的旋轉方向(0 為順時針；1 為逆時針；2 為停止 */
  /* speed_m：代表馬達的旋轉速度(從 0 到 255)，數值愈大，旋轉速度愈快 */
  if (motor_n == 1) {
      if (direction_m == 2) {
        digitalWrite(4, direction_m);
        analogWrite(5, 0);
      } else {
        digitalWrite(4, direction_m);
        analogWrite(5, speed_m);
      }
    } else {
      if (direction_m == 2) {
        digitalWrite(7, direction_m);
        analogWrite(6, 0);
      } else {
        digitalWrite(7, direction_m);
        analogWrite(6, speed_m);
      }
   }
}

void setup() {
  pinMode(4, OUTPUT);    // 腳位 4 控制 M1 的旋轉方向
  pinMode(5, OUTPUT);    // 腳位 5 控制 M1 的旋轉速度
  pinMode(6, OUTPUT);    // 腳位 6 控制 M2 的旋轉速度
  pinMode(7, OUTPUT);    // 腳位 7 控制 M2 的旋轉方向

  delay(100);
  motor_c(1, 0, 150);
  motor_c(2, 0, 150);

}

void loop() {

}