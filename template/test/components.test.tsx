import type { HtmlEscapedString } from "hono/utils/html";
import { describe, expect, it } from "vitest";
import { Button } from "../app/views/components/button.tsx";
import { Field, Input, Select, Textarea } from "../app/views/components/form.tsx";

const html = async (node: HtmlEscapedString | Promise<HtmlEscapedString>) =>
  (await node).toString();

describe("Button", () => {
  it("variant を data-variant にする", async () => {
    expect(await html(<Button>保存</Button>)).toBe('<button class="button">保存</button>');
    expect(await html(<Button variant="primary">保存</Button>)).toBe(
      '<button class="button" data-variant="primary">保存</button>',
    );
  });

  it("href を付けると <a> にする", async () => {
    expect(await html(<Button href="/">戻る</Button>)).toBe('<a class="button" href="/">戻る</a>');
  });
});

describe("フォーム部品", () => {
  it("class に control を付け、ほかの属性はそのまま渡す", async () => {
    expect(await html(<Input name="q" aria-invalid="true" />)).toBe(
      '<input class="control" name="q" aria-invalid="true"/>',
    );
    expect(
      await html(
        <Select name="s">
          <option>a</option>
        </Select>,
      ),
    ).toBe('<select class="control" name="s"><option>a</option></select>');
    expect(await html(<Textarea name="t" />)).toBe(
      '<textarea class="control" name="t"></textarea>',
    );
  });
});

describe("Field", () => {
  it("ラベルとエラーメッセージを入力欄に結び付ける", async () => {
    expect(
      await html(
        <Field label="名前" for="name" error="必須です">
          <Input id="name" />
        </Field>,
      ),
    ).toBe(
      '<div class="field"><label for="name">名前</label><input class="control" id="name"/><p class="error" id="name-error">必須です</p></div>',
    );
  });
});
