--- 
title: deploy_policies
hide_title: false
hide_table_of_contents: false
keywords:
  - deploy_policies
  - clouddeploy
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the deploy_policies resource in the google clouddeploy service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>deploy_policies</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="deploy_policies" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.clouddeploy.deploy_policies" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the `DeployPolicy`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deployPolicies/&#123;deployPolicy&#125;`. The `deployPolicy` component must match `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. Annotations must meet the following constraints: * Annotations are key/value pairs. * Valid annotation keys have two segments: an optional prefix and name, separated by a slash (`/`). * The name segment is required and must be 63 characters or less, beginning and ending with an alphanumeric character (`[a-z0-9A-Z]`) with dashes (`-`), underscores (`_`), dots (`.`), and alphanumerics between. * The prefix is optional. If specified, the prefix must be a DNS subdomain: a series of DNS labels separated by dots(`.`), not longer than 253 characters in total, followed by a slash (`/`). See https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/#syntax-and-character-set for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the deploy policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the `DeployPolicy`. Max length is 255 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>The weak etag of the `DeployPolicy` resource. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be &lt;= 128 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="rules" /></td>
    <td><code>array</code></td>
    <td>Required. Rules to apply. At least one rule must be present.</td>
</tr>
<tr>
    <td><CopyableCode code="selectors" /></td>
    <td><code>array</code></td>
    <td>Required. Selected resources to which the policy will be applied. At least one selector is required. If one selector matches the resource the policy applies. For example, if there are two selectors and the action being attempted matches one of them, the policy will apply to that action.</td>
</tr>
<tr>
    <td><CopyableCode code="suspended" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When suspended, the policy will not prevent actions from occurring, even if the action violates the policy.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `DeployPolicy`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Most recent time at which the deploy policy was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Name of the `DeployPolicy`. Format is `projects/&#123;project&#125;/locations/&#123;location&#125;/deployPolicies/&#123;deployPolicy&#125;`. The `deployPolicy` component must match `[a-z]([a-z0-9-]&#123;0,61&#125;[a-z0-9])?`</td>
</tr>
<tr>
    <td><CopyableCode code="annotations" /></td>
    <td><code>object</code></td>
    <td>Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. Annotations must meet the following constraints: * Annotations are key/value pairs. * Valid annotation keys have two segments: an optional prefix and name, separated by a slash (`/`). * The name segment is required and must be 63 characters or less, beginning and ending with an alphanumeric character (`[a-z0-9A-Z]`) with dashes (`-`), underscores (`_`), dots (`.`), and alphanumerics between. * The prefix is optional. If specified, the prefix must be a DNS subdomain: a series of DNS labels separated by dots(`.`), not longer than 253 characters in total, followed by a slash (`/`). See https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/#syntax-and-character-set for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Time at which the deploy policy was created.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. Description of the `DeployPolicy`. Max length is 255 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>The weak etag of the `DeployPolicy` resource. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be &lt;= 128 bytes.</td>
</tr>
<tr>
    <td><CopyableCode code="rules" /></td>
    <td><code>array</code></td>
    <td>Required. Rules to apply. At least one rule must be present.</td>
</tr>
<tr>
    <td><CopyableCode code="selectors" /></td>
    <td><code>array</code></td>
    <td>Required. Selected resources to which the policy will be applied. At least one selector is required. If one selector matches the resource the policy applies. For example, if there are two selectors and the action being attempted matches one of them, the policy will apply to that action.</td>
</tr>
<tr>
    <td><CopyableCode code="suspended" /></td>
    <td><code>boolean</code></td>
    <td>Optional. When suspended, the policy will not prevent actions from occurring, even if the action violates the policy.</td>
</tr>
<tr>
    <td><CopyableCode code="uid" /></td>
    <td><code>string</code></td>
    <td>Output only. Unique identifier of the `DeployPolicy`.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Most recent time at which the deploy policy was updated.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deploy_policies_id"><code>deploy_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets details of a single DeployPolicy.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists DeployPolicies in a given project and location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-deploy_policy_id"><code>deploy_policy_id</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Creates a new DeployPolicy in a given project and location.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deploy_policies_id"><code>deploy_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-update_mask"><code>update_mask</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Updates the parameters of a single DeployPolicy.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-deploy_policies_id"><code>deploy_policies_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-allow_missing"><code>allow_missing</code></a>, <a href="#parameter-etag"><code>etag</code></a>, <a href="#parameter-request_id"><code>request_id</code></a>, <a href="#parameter-validate_only"><code>validate_only</code></a></td>
    <td>Deletes a single DeployPolicy.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-deploy_policies_id">
    <td><CopyableCode code="deploy_policies_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deployPoliciesId)</td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-allow_missing">
    <td><CopyableCode code="allow_missing" /></td>
    <td><code>boolean</code></td>
    <td> (wire: allowMissing)</td>
</tr>
<tr id="parameter-deploy_policy_id">
    <td><CopyableCode code="deploy_policy_id" /></td>
    <td><code>string</code></td>
    <td> (wire: deployPolicyId)</td>
</tr>
<tr id="parameter-etag">
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-request_id">
    <td><CopyableCode code="request_id" /></td>
    <td><code>string</code></td>
    <td> (wire: requestId)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-validate_only">
    <td><CopyableCode code="validate_only" /></td>
    <td><code>boolean</code></td>
    <td> (wire: validateOnly)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets details of a single DeployPolicy.

```sql
SELECT
name,
annotations,
createTime,
description,
etag,
labels,
rules,
selectors,
suspended,
uid,
updateTime
FROM google.clouddeploy.deploy_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND deploy_policies_id = '{{ deploy_policies_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists DeployPolicies in a given project and location.

```sql
SELECT
name,
annotations,
createTime,
description,
etag,
labels,
rules,
selectors,
suspended,
uid,
updateTime
FROM google.clouddeploy.deploy_policies
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a new DeployPolicy in a given project and location.

```sql
INSERT INTO google.clouddeploy.deploy_policies (
data__annotations,
data__description,
data__etag,
data__labels,
data__rules,
data__selectors,
data__suspended,
locations_id,
projectsId,
deploy_policy_id,
request_id,
validate_only
)
SELECT 
'{{ annotations }}',
'{{ description }}',
'{{ etag }}',
'{{ labels }}',
'{{ rules }}',
'{{ selectors }}',
{{ suspended }},
'{{ locations_id }}',
'{{ projectsId }}',
'{{ deploy_policy_id }}',
'{{ request_id }}',
'{{ validate_only }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: deploy_policies
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the deploy_policies resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the deploy_policies resource.
    - name: annotations
      value: "{{ annotations }}"
      description: |
        Optional. User annotations. These attributes can only be set and used by the user, and not by Cloud Deploy. Annotations must meet the following constraints: * Annotations are key/value pairs. * Valid annotation keys have two segments: an optional prefix and name, separated by a slash (\`/\`). * The name segment is required and must be 63 characters or less, beginning and ending with an alphanumeric character (\`[a-z0-9A-Z]\`) with dashes (\`-\`), underscores (\`_\`), dots (\`.\`), and alphanumerics between. * The prefix is optional. If specified, the prefix must be a DNS subdomain: a series of DNS labels separated by dots(\`.\`), not longer than 253 characters in total, followed by a slash (\`/\`). See https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations/#syntax-and-character-set for more details.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. Description of the \`DeployPolicy\`. Max length is 255 characters.
    - name: etag
      value: "{{ etag }}"
      description: |
        The weak etag of the \`DeployPolicy\` resource. This checksum is computed by the server based on the value of other fields, and may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding.
    - name: labels
      value: "{{ labels }}"
      description: |
        Labels are attributes that can be set and used by both the user and by Cloud Deploy. Labels must meet the following constraints: * Keys and values can contain only lowercase letters, numeric characters, underscores, and dashes. * All characters must use UTF-8 encoding, and international characters are allowed. * Keys must start with a lowercase letter or international character. * Each resource is limited to a maximum of 64 labels. Both keys and values are additionally constrained to be <= 128 bytes.
    - name: rules
      description: |
        Required. Rules to apply. At least one rule must be present.
      value:
        - rolloutRestriction:
            actions:
              - "{{ actions }}"
            id: "{{ id }}"
            invokers:
              - "{{ invokers }}"
            timeWindows:
              oneTimeWindows:
                - endDate:
                    day: {{ day }}
                    month: {{ month }}
                    year: {{ year }}
                  endTime:
                    hours: {{ hours }}
                    minutes: {{ minutes }}
                    nanos: {{ nanos }}
                    seconds: {{ seconds }}
                  startDate:
                    day: {{ day }}
                    month: {{ month }}
                    year: {{ year }}
                  startTime:
                    hours: {{ hours }}
                    minutes: {{ minutes }}
                    nanos: {{ nanos }}
                    seconds: {{ seconds }}
              timeZone: "{{ timeZone }}"
              weeklyWindows:
                - daysOfWeek: "{{ daysOfWeek }}"
                  endTime:
                    hours: {{ hours }}
                    minutes: {{ minutes }}
                    nanos: {{ nanos }}
                    seconds: {{ seconds }}
                  startTime:
                    hours: {{ hours }}
                    minutes: {{ minutes }}
                    nanos: {{ nanos }}
                    seconds: {{ seconds }}
    - name: selectors
      description: |
        Required. Selected resources to which the policy will be applied. At least one selector is required. If one selector matches the resource the policy applies. For example, if there are two selectors and the action being attempted matches one of them, the policy will apply to that action.
      value:
        - deliveryPipeline:
            id: "{{ id }}"
            labels: "{{ labels }}"
          target:
            id: "{{ id }}"
            labels: "{{ labels }}"
    - name: suspended
      value: {{ suspended }}
      description: |
        Optional. When suspended, the policy will not prevent actions from occurring, even if the action violates the policy.
    - name: deploy_policy_id
      value: "{{ deploy_policy_id }}"
    - name: request_id
      value: "{{ request_id }}"
    - name: validate_only
      value: {{ validate_only }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the parameters of a single DeployPolicy.

```sql
UPDATE google.clouddeploy.deploy_policies
SET 
data__annotations = '{{ annotations }}',
data__description = '{{ description }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__rules = '{{ rules }}',
data__selectors = '{{ selectors }}',
data__suspended = {{ suspended }}
WHERE 
locations_id = '{{ locations_id }}' --required
AND deploy_policies_id = '{{ deploy_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = {{ allow_missing}}
AND request_id = '{{ request_id}}'
AND update_mask = '{{ update_mask}}'
AND validate_only = {{ validate_only}}
RETURNING
name,
done,
error,
metadata,
response;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes a single DeployPolicy.

```sql
DELETE FROM google.clouddeploy.deploy_policies
WHERE locations_id = '{{ locations_id }}' --required
AND deploy_policies_id = '{{ deploy_policies_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND allow_missing = '{{ allow_missing }}'
AND etag = '{{ etag }}'
AND request_id = '{{ request_id }}'
AND validate_only = '{{ validate_only }}'
;
```
</TabItem>
</Tabs>
