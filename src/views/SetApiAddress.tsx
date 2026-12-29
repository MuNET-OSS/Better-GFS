import { defineComponent, ref } from 'vue';
import { NButton, NFlex, NInput, useMessage } from 'naive-ui';
import { apiAddress, myInfo, token } from '@/store/refs';
import { useRouter } from 'vue-router';

export default defineComponent({
  setup() {
    const message = useMessage();
    const router = useRouter();
    // 使用本地草稿状态，避免输入过程中实时触发 myInfo 请求
    const inputAddress = ref(apiAddress.value);
    const inputToken = ref(token.value);

    const start = () => {
      let address = inputAddress.value.trim();
      if (!address) {
        message.error('请输入地址');
        return;
      }
      if (!/^https?:\/\//i.test(address)) {
        address = `http://${address}`;
      }
      address = address.replace(/\/+$/, '');

      const nextToken = inputToken.value.trim();
      const unchanged = apiAddress.value === address && token.value === nextToken;
      apiAddress.value = address;
      token.value = nextToken;
      if (unchanged) {
        myInfo.refresh();
      }
      router.replace({ name: 'index' });
    };

    const onEnter = (e: KeyboardEvent) => {
      if (e.key === 'Enter') start();
    };

    return () => <div class="h-100vh flex items-center justify-center">
      <NFlex vertical class="w-[min(90vw,28rem)]" size="medium">
        <NFlex vertical size="small">
          <div>OneBot API 地址</div>
          <NInput
            v-model:value={inputAddress.value}
            placeholder="例如 https://example.com"
            onKeyup={onEnter}
          />
        </NFlex>
        <NFlex vertical size="small">
          <div>访问令牌（可选）</div>
          <NInput
            v-model:value={inputToken.value}
            type="password"
            showPasswordOn="click"
            clearable
            placeholder="无密码可留空"
            onKeyup={onEnter}
          />
        </NFlex>
        <NButton type="primary" block onClick={start}>启动！</NButton>
      </NFlex>
    </div>;
  },
});
